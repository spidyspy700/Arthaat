"""The Marathi voice: Sanjay, from AI4Bharat Indic Parler-TTS (Apache 2.0). make-audio.py runs this when a Marathi line is new.
  D:/video-editing/envs/indic-tts/Scripts/python.exe tools/sanjay.py jobs.json      jobs: [[text, take, wav file], ...]
Loading the voice takes minutes, a line takes seconds."""
import json, os, re, sys

os.environ.setdefault("HF_HOME", "D:/video-editing/hf-cache")
os.environ.setdefault("HF_HUB_OFFLINE", "1")
MODEL = "ai4bharat/indic-parler-tts"
STYLE = ("Sanjay speaks in a warm, natural, conversational tone at a slightly slow, clear pace, with slight expressivity."
         " The recording is of very high quality, with the voice sounding clear and very close up, with no background noise.")

import soundfile, torch
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer

sys.stdout.reconfigure(encoding="utf-8")
dev = "cuda" if torch.cuda.is_available() else "cpu"
model = ParlerTTSForConditionalGeneration.from_pretrained(MODEL, torch_dtype=torch.float16 if dev == "cuda" else torch.float32).to(dev)
words = AutoTokenizer.from_pretrained(MODEL)
style = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)(STYLE, return_tensors="pt").to(dev)
for text, take, out in json.load(open(sys.argv[1], encoding="utf-8")):
    p = words(text.replace("“", "").replace("”", "").strip(), return_tensors="pt").to(dev)
    for again in range(4):  # a line that ends too early was cut off: try once more
        torch.manual_seed(7 + 101 * take + 1009 * again)
        with torch.no_grad():
            a = model.generate(input_ids=style.input_ids, attention_mask=style.attention_mask,
                               prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
        sound = a.float().cpu().numpy().squeeze()
        soundfile.write(out, sound, model.config.sampling_rate)
        if len(re.sub(r"[\s.,:;?!“”‘’'-]", "", text)) / (len(sound) / model.config.sampling_rate) < 15.5:
            break
    print(f"  {text[:70]}", flush=True)
