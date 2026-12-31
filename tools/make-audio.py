"""Record a lesson's sentences once, as ordinary audio files, with AI4Bharat Indic Parler-TTS (Apache 2.0, runs on
this computer). The site only plays the files. One Marathi speaker, Sanjay, reads the English and the Marathi.

  D:/video-editing/envs/indic-tts/Scripts/python.exe tools/make-audio.py 1-1 1-2        new or changed lines only
  ... tools/make-audio.py 1-1 --redo 3f2a91c0de,77ab...       another take of these; a story sentence has its own id

Loading the voice takes minutes, a line takes seconds: give several lessons at once.
Then check what was said:  hyperframes venv python tools/check-audio.py 1-1
"""
import argparse, hashlib, json, os, re, subprocess, sys, time
from pathlib import Path

os.environ.setdefault("HF_HOME", "D:/video-editing/hf-cache")
os.environ.setdefault("HF_HUB_OFFLINE", "1")
ROOT = Path(__file__).resolve().parent.parent
MODEL = "ai4bharat/indic-parler-tts"
STYLE = (" speaks in a warm, natural, conversational tone at a slightly slow, clear pace, with slight expressivity."
         " The recording is of very high quality, with the voice sounding clear and very close up, with no background noise.")
VOICE = "Sanjay"
PARTS = ROOT / ".recordings"  # untouched takes, one per sentence, not in git


def key(text):
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:10]


def lines(lesson):
    """(language, text) for everything with a Listen button."""
    for idea in lesson["ideas"]:
        for en, _, mr in idea["see"] + idea.get("heard", {}).get("rows", []):
            yield "en", en
            yield "mr", mr
    for name in ("plain", "polished"):
        yield "en", lesson["speak"][name][1]
    for word in lesson["words"]["list"]:
        yield "en", word["example"]


def sentences(paragraph):
    return [s for s in re.split(r"(?<=[.!?”])\s+(?=[“A-Z])", paragraph) if s]


def spoken(text):
    text = re.sub(r"\bHR\b", "H. R.", text)  # the voice garbles it as one word
    return text.replace("’", "'").replace("“", "").replace("”", "").strip()


def ff(*args):
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *map(str, args)], check=True)


TRIM = "silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse"


class Speaker:
    def __init__(self):
        import torch
        from parler_tts import ParlerTTSForConditionalGeneration
        from transformers import AutoTokenizer
        self.torch, self.dev = torch, "cuda" if torch.cuda.is_available() else "cpu"
        self.model = ParlerTTSForConditionalGeneration.from_pretrained(
            MODEL, torch_dtype=torch.float16 if self.dev == "cuda" else torch.float32).to(self.dev)
        self.words = AutoTokenizer.from_pretrained(MODEL)
        self.style = AutoTokenizer.from_pretrained(self.model.config.text_encoder._name_or_path)

    def wav(self, text, seed, out):
        import soundfile
        self.torch.manual_seed(seed)
        d = self.style(VOICE + STYLE, return_tensors="pt").to(self.dev)
        p = self.words(spoken(text), return_tensors="pt").to(self.dev)
        with self.torch.no_grad():
            a = self.model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask,
                                    prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
        sound = a.float().cpu().numpy().squeeze()
        soundfile.write(str(out), sound, self.model.config.sampling_rate)
        return len(sound) / self.model.config.sampling_rate


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("lessons", nargs="+")
    ap.add_argument("--redo", default="")
    a = ap.parse_args()
    redo, speaker = set(filter(None, a.redo.split(","))), None
    PARTS.mkdir(exist_ok=True)
    for name in a.lessons:
        lesson = json.loads((ROOT / "lessons" / f"{name}.json").read_text(encoding="utf-8"))
        home = ROOT / "audio" / name
        home.mkdir(parents=True, exist_ok=True)
        index_file = home / "index.json"
        takes = json.loads(index_file.read_text(encoding="utf-8"))["takes"] if index_file.exists() else {}
        index = {"lines": {}, "story": None, "takes": takes}
        jobs = [(text, [[text]]) for _, text in lines(lesson)]
        story = "\n".join(lesson["read"]["story"])
        jobs.append((story, [sentences(p) for p in lesson["read"]["story"]]))
        for text, paragraphs in jobs:
            out = home / f"{key(text)}.mp3"
            if text == story:
                index["story"] = out.name
            else:
                index["lines"][text] = out.name
            if out.exists() and not redo & {key(s) for p in paragraphs for s in p}:
                continue
            began, inputs, joins = time.time(), [], []
            for paragraph in paragraphs:
                for sentence in paragraph:
                    k = key(sentence)
                    if k in redo:
                        takes[k] = takes.get(k, 0) + 1
                        redo.discard(k)
                    part = PARTS / f"{k}-{takes.get(k, 0)}.wav"
                    if not part.exists():
                        speaker = speaker or Speaker()
                        for again in range(4):  # a line that ends too early was cut off: try once more
                            seconds = speaker.wav(sentence, 7 + 101 * takes.get(k, 0) + 1009 * again, part)
                            if len(re.sub(r"[\s.,:;?!“”‘’'-]", "", sentence)) / seconds < 15.5:
                                break
                        print(f"  {k} {sentence[:70]}", flush=True)
                    gap = 0.12 if text != story else 0.75 if sentence == paragraph[-1] else 0.35
                    joins.append(f"[{len(joins)}:a]{TRIM},aresample=44100,apad=pad_dur={gap}[p{len(joins)}]")
                    inputs += ["-i", part]
            n = len(joins)
            graph = ";".join(joins) + ";" + "".join(f"[p{i}]" for i in range(n))
            graph += f"concat=n={n}:v=0:a=1,loudnorm=I=-17:TP=-1.5:LRA=11[out]"
            ff(*inputs, "-filter_complex", graph, "-map", "[out]", "-ar", 44100, "-ac", 1, "-b:a", "64k", out)
            print(f"{name}/{out.stem} {time.time() - began:.0f}s", flush=True)
            index_file.write_text(json.dumps(index, ensure_ascii=False, indent=1), encoding="utf-8")
        for old in set(home.glob("*.mp3")) - {home / f for f in [index["story"], *index["lines"].values()]}:
            old.unlink()  # its sentence is no longer in the lesson
        index_file.write_text(json.dumps(index, ensure_ascii=False, indent=1), encoding="utf-8")
    print("done")


if __name__ == "__main__":
    main()
