"""Makes private-view/ from site/: the copy for a private Claude artifact (all lessons in one file, no recordings).

    python tools/build-site.py && python tools/build-private-view.py
"""
import json, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE, VIEW = ROOT / 'site', ROOT / 'private-view'
SEARCH = 'Arthaat, an online course in advanced English explained in Marathi, set like an illustrated school reader. Open a lesson, choose, arrange and write sentences, read a short funny story, speak aloud, and revise. Chapters cover grammar, emails, interviews, tone, idioms, songs and humour. Also: English grammar course, spoken English, Marathi to English.'


def swap(name, *pairs):
    file = VIEW / name
    text = file.read_text(encoding='utf-8')
    for old, new in pairs:
        assert old in text, old
        text = text.replace(old, new)
    file.write_text(text, encoding='utf-8', newline='\n')


if VIEW.exists():
    shutil.rmtree(VIEW)
shutil.copytree(SITE, VIEW, ignore=shutil.ignore_patterns('_headers', '404.html', 'audio', 'lessons'))
lessons = {f.stem: json.loads(f.read_text(encoding='utf-8')) for f in sorted((SITE / 'lessons').glob('*.json'))}
(VIEW / 'lessons').mkdir()
(VIEW / 'lessons/all.json').write_text('{\n' + ',\n'.join(f'"{k}": {json.dumps(v, ensure_ascii=False)}' for k, v in lessons.items()) + '\n}\n', encoding='utf-8', newline='\n')
swap('mockups/lesson.html', ("'../'", "'../index.html'"),
     ('const load = async (id) => (await fetch(`../lessons/${id}.json`)).json();', "const every = await (await fetch('../lessons/all.json')).json(), load = async (id) => structuredClone(every[id]);"))
swap('index.html', ('</title>', f'</title>\n<meta name="claude:search" content="{SEARCH}">'),
     ('fetch(`lessons/${next.id}.json`).then((r) => r.json()).then((l) =>', "fetch('lessons/all.json').then((r) => r.json()).then((all) => all[next.id]).then((l) =>"))
print(len(lessons), 'lessons in', VIEW)
