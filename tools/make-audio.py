"""Record a lesson's sentences once, as ordinary audio files, with AI4Bharat Indic Parler-TTS (Apache 2.0, runs on
this computer). The site only plays the files. The same two Marathi speakers read the English and the Marathi.

  D:/video-editing/envs/indic-tts/Scripts/python.exe tools/make-audio.py 1-1            new or changed lines only
  ... tools/make-audio.py 1-1 --redo sunita/3f2a91c0de,sanjay/77ab...                    another take of these

Then check what was said:  hyperframes venv python tools/check-audio.py 1-1
"""
import argparse, hashlib, json, os, re, subprocess, sys, tempfile, time
from pathlib import Path

os.environ.setdefault("HF_HOME", "D:/video-editing/hf-cache")
os.environ.setdefault("HF_HUB_OFFLINE", "1")
ROOT = Path(__file__).resolve().parent.parent
MODEL = "ai4bharat/indic-parler-tts"
STYLE = (" speaks in a warm, natural, conversational tone at a slightly slow, clear pace, with slight expressivity."
         " The recording is of very high quality, with the voice sounding clear and very close up, with no background noise.")
VOICES = {"sunita": "Sunita", "sanjay": "Sanjay"}
NARRATOR = "sunita"  # reads the story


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

    def wav(self, voice, text, seed, out):
        import soundfile
        self.torch.manual_seed(seed)
        d = self.style(VOICES[voice] + STYLE, return_tensors="pt").to(self.dev)
        p = self.words(spoken(text), return_tensors="pt").to(self.dev)
        with self.torch.no_grad():
            a = self.model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask,
                                    prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
        soundfile.write(str(out), a.float().cpu().numpy().squeeze(), self.model.config.sampling_rate)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("lesson")
    ap.add_argument("--redo", default="")
    a = ap.parse_args()
    lesson = json.loads((ROOT / "lessons" / f"{a.lesson}.json").read_text(encoding="utf-8"))
    home = ROOT / "audio" / a.lesson
    index_file = home / "index.json"
    old = json.loads(index_file.read_text(encoding="utf-8")) if index_file.exists() else {"takes": {}}
    takes, redo = old["takes"], set(filter(None, a.redo.split(",")))
    jobs = [(v, lang, text, [[text]]) for v in VOICES for lang, text in lines(lesson)]
    story = "\n".join(lesson["read"]["story"])
    jobs.append((NARRATOR, "en", story, [sentences(p) for p in lesson["read"]["story"]]))
    speaker, index = None, {"voices": {v: {} for v in VOICES}, "story": None, "takes": takes}
    for voice, lang, text, paragraphs in jobs:
        name = f"{voice}/{key(text)}"
        out = home / f"{name}.mp3"
        out.parent.mkdir(parents=True, exist_ok=True)
        if text == story:
            index["story"] = f"{name}.mp3"
        else:
            index["voices"][voice][text] = f"{name}.mp3"
        if out.exists() and name not in redo:
            continue
        if name in redo:
            takes[name] = takes.get(name, 0) + 1
        speaker = speaker or Speaker()
        began = time.time()
        with tempfile.TemporaryDirectory() as tmp:
            tmp, parts = Path(tmp), []
            for i, paragraph in enumerate(paragraphs):
                for j, sentence in enumerate(paragraph):
                    raw, part = tmp / "raw.wav", tmp / f"{i:02}-{j:02}.wav"
                    speaker.wav(voice, sentence, 7 + 101 * takes.get(name, 0), raw)
                    gap = 0.75 if j == len(paragraph) - 1 else 0.35
                    ff("-i", raw, "-af", f"{TRIM},apad=pad_dur={gap if len(paragraphs) > 1 else 0.12}", "-ar", 44100, "-ac", 1, part)
                    parts.append(part)
            (tmp / "list.txt").write_text("".join(f"file '{p.as_posix()}'\n" for p in parts))
            ff("-f", "concat", "-safe", 0, "-i", tmp / "list.txt", "-af", "loudnorm=I=-17:TP=-1.5:LRA=11", "-ar", 44100, "-b:a", "64k", out)
        print(f"{name} {time.time() - began:.0f}s {lang} {text[:60]}", flush=True)
        index_file.write_text(json.dumps(index, ensure_ascii=False, indent=1), encoding="utf-8")
    home.mkdir(parents=True, exist_ok=True)
    index_file.write_text(json.dumps(index, ensure_ascii=False, indent=1), encoding="utf-8")
    print("done")


main()
