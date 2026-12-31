"""Write down what each recording says and list the ones that differ from the lesson.
  hyperframes-ai-video-generation/.venv/Scripts/python.exe tools/check-audio.py 1-1"""
import json, re, subprocess, sys
from difflib import SequenceMatcher
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

sys.stdout.reconfigure(encoding="utf-8")
home = Path(__file__).resolve().parent.parent / "audio" / sys.argv[1]
index = json.loads((home / "index.json").read_text(encoding="utf-8"))
model = WhisperModel("small", device="cpu", compute_type="int8", download_root=r"D:\video-editing\models\whisper", local_files_only=True)
bare = lambda t: re.sub(r"[^\w\u0900-\u097f]", "", t.lower())
lesson = json.loads((home.parent.parent / "lessons" / f"{sys.argv[1]}.json").read_text(encoding="utf-8"))
jobs = [("story", {"\n".join(lesson["read"]["story"]): index["story"]}), ("line", index["lines"])]
for kind, files in jobs:
    for text, name in files.items():
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(home / name), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True).stdout
        x = np.frombuffer(raw, np.float32)
        lang = "mr" if kind != "story" and re.search(r"[\u0900-\u097f]", text) else "en"
        heard = " ".join(s.text.strip() for s in model.transcribe(x, language=lang, beam_size=5)[0])
        same, seconds = SequenceMatcher(None, bare(text), bare(heard)).ratio(), len(x) / 16000
        moves = SequenceMatcher(None, bare(text), bare(heard), autojunk=False).get_opcodes()
        dropped = max([b - a - (d - c) for _, a, b, c, d in moves], default=0)  # longest run of letters nobody said
        pace = len(bare(text)) / max(seconds, .1)
        stops = re.findall(r"silence_duration: ([\d.]+)", subprocess.run(["ffmpeg", "-hide_banner", "-i", str(home / name), "-af",
                           "silencedetect=noise=-38dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr)
        marks = len(re.findall(r"[,.;:?!…”](?=\s|$)", text)) + 1
        flag = "LOOK" if (lang == "en" and len(stops) > marks) or same < (.86 if lang == "en" else .7) or not 5 < pace < 22 or (lang == "en" and dropped > 10) else "ok  "
        print(f"{flag} {same:.2f} {seconds:4.1f}s {pace:4.1f}/s {name[:-4]} | pauses {len(stops)}, marks {marks} | {text[:200]} | {heard}", flush=True)
