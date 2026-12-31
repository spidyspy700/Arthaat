"""Record a lesson's sentences once, as ordinary audio files, on this computer. The site only plays the files.
English: Emma, from Kokoro (Apache 2.0). Marathi: Sanjay, from Indic Parler-TTS (Apache 2.0), through sanjay.py.

  ../../hyperframes-ai-video-generation/.venv/Scripts/python.exe tools/make-audio.py 1-1 1-2     new or changed lines only
  ... tools/make-audio.py 1-1 --redo 3f2a91c0de,77ab...     another take of these Marathi lines
  ... tools/make-audio.py 1-1 1-2 --sounds                  only show how each English line will be pronounced

Then check pauses and words:  same python, tools/check-audio.py 1-1
"""
import argparse, hashlib, json, os, re, subprocess, sys, tempfile, warnings
from pathlib import Path

os.environ.setdefault("HF_HUB_OFFLINE", "1")
warnings.filterwarnings("ignore")
ROOT = Path(__file__).resolve().parent.parent
PARTS = ROOT / ".recordings"  # untouched takes, not in git
MARATHI = "D:/video-editing/envs/indic-tts/Scripts/python.exe"
VOICE, SPEED = "bf_emma", 0.86
EMMA = f"{VOICE}{SPEED}"  # part of each file name, so a new voice or speed records everything again
# Words the English voice doesn't know or says in an old-fashioned way, in its own sound letters.
NAMES = {"Rohan": "ɹˈQhən", "Satara": "sɑːtˈɑːɹɑː", "Sagar": "sˈɑːɡə", "Pawar": "pəwˈɑː", "Meera": "mˈɪəɹə", "Aisha": "ɑːˈiːʃə",
         "Leena": "lˈiːnə", "Pune": "pˈuːnA", "Sameer": "səmˈɪə", "HR": "ˌAʧˈɑː", "assumed": "əsˈuːmd", "assume": "əsˈuːm"}


def key(text, voice=""):
    return hashlib.sha1((voice + text).encode("utf-8")).hexdigest()[:10]


def lines(lesson):
    """(language, text) for everything with a Listen button."""
    for idea in lesson["ideas"]:
        yield "en", idea["model"]["en"]
        yield "mr", idea["model"]["mr"]
        for en, mr in [(g["en"], g["mr"]) for g in idea["grow"][1:]] + [(r[0], r[2]) for r in idea.get("heard", {}).get("rows", [])]:
            yield "en", en
            yield "mr", mr
    for name in ("plain", "polished") if "speak" in lesson else ():
        yield "en", lesson["speak"][name][1]
    for word in lesson["words"]["list"]:
        yield "en", word["example"]


def sentences(paragraph):
    return [s for s in re.split(r"(?<=[.!?”])\s+(?=[“A-Z])", paragraph) if s]


def spoken(text):
    text = text.replace("’", "'").replace("“", "").replace("”", "").replace("-ला", "[la](/lˈɑː/)").strip()
    return re.sub(r"\b(" + "|".join(NAMES) + r")\b", lambda m: f"[{m[0]}](/{NAMES[m[0]]}/)", text)


def ff(*args):
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *map(str, args)], check=True)


TRIM = "silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse"


class Emma:
    def __init__(self, aloud=True):
        from kokoro import KPipeline
        self.read = KPipeline(lang_code="b", repo_id="hexgrad/Kokoro-82M", model=aloud)

    def sounds(self, text):
        sounds = " ".join(r.phonemes for r in self.read(spoken(text), voice=None))
        return sounds + ("    <-- UNKNOWN: add it to NAMES" if re.search(r"[❓()]", sounds) else "")

    def wav(self, text, out):
        import numpy, soundfile
        soundfile.write(str(out), numpy.concatenate([r.audio.numpy() for r in self.read(spoken(text), voice=VOICE, speed=SPEED)]), 24000)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("lessons", nargs="+")
    ap.add_argument("--redo", default="")
    ap.add_argument("--sounds", action="store_true")
    a = ap.parse_args()
    redo, emma, marathi, work = set(filter(None, a.redo.split(","))), None, [], []
    PARTS.mkdir(exist_ok=True)
    for name in a.lessons:
        lesson = json.loads((ROOT / "lessons" / f"{name}.json").read_text(encoding="utf-8"))
        home = ROOT / "audio" / name
        home.mkdir(parents=True, exist_ok=True)
        old = json.loads((home / "index.json").read_text(encoding="utf-8")) if (home / "index.json").exists() else {}
        index = {"lines": {}, "story": None, "takes": old.get("takes", {})}
        story = "\n".join(lesson["read"]["story"])
        jobs = [(lang, text, [[text]] if lang == "mr" else [sentences(text)]) for lang, text in lines(lesson)]
        jobs.append(("en", story, [sentences(p) for p in lesson["read"]["story"]]))
        for lang, text, paragraphs in jobs:
            k = key(text, EMMA if lang == "en" else "")
            out, parts = home / f"{k}.mp3", []
            if text == story:
                index["story"] = out.name
                index["storyText"] = story  # lets the tests notice when the story has changed since
            else:
                index["lines"][text] = out.name
            if lang == "mr":
                if k in redo:
                    index["takes"][k] = index["takes"].get(k, 0) + 1
                take = index["takes"].get(k, 0)
                part = PARTS / f"{k}-{take}.wav"
                if (not out.exists() or k in redo) and not part.exists():
                    marathi.append([text, take, str(part)])
                parts.append((part, 0.12))
            else:
                for paragraph in paragraphs:
                    for sentence in paragraph:
                        part = PARTS / f"{key(sentence, EMMA)}-emma-{key(spoken(sentence))}.wav"
                        if a.sounds:
                            emma = emma or Emma(aloud=False)
                            print(f"{sentence}\n    {emma.sounds(sentence)}")
                        elif not part.exists():
                            emma = emma or Emma()
                            emma.wav(sentence, part)
                            out.unlink(missing_ok=True)
                        ends = sentence == paragraph[-1]
                        parts.append((part, 0.12 if len(paragraphs) == 1 and ends else 0.7 if ends else 0.4))
            if not out.exists() or k in redo:
                work.append((out, parts))
        work.append((home, index))
    if a.sounds:
        return
    if marathi:
        with tempfile.TemporaryDirectory() as t:
            jobs = Path(t) / "jobs.json"
            jobs.write_text(json.dumps(marathi, ensure_ascii=False), encoding="utf-8")
            subprocess.run([MARATHI, str(ROOT / "tools" / "sanjay.py"), str(jobs)], check=True)
    for out, parts in work:
        if out.is_dir():
            for stale in set(out.glob("*.mp3")) - {out / f for f in [parts["story"], *parts["lines"].values()]}:
                stale.unlink()  # its sentence is no longer in the lesson
            (out / "index.json").write_text(json.dumps(parts, ensure_ascii=False, indent=1), encoding="utf-8")
            continue
        inputs = [x for part, _ in parts for x in ("-i", part)]
        graph = "".join(f"[{i}:a]{TRIM},aresample=44100,apad=pad_dur={gap}[p{i}];" for i, (_, gap) in enumerate(parts))
        graph += "".join(f"[p{i}]" for i in range(len(parts)))
        graph += f"concat=n={len(parts)}:v=0:a=1,loudnorm=I=-17:TP=-1.5:LRA=11[out]"
        ff(*inputs, "-filter_complex", graph, "-map", "[out]", "-ar", 44100, "-ac", 1, "-b:a", "64k", out)
        print(f"{out.parent.name}/{out.stem}", flush=True)
    print("done")


if __name__ == "__main__":
    main()
