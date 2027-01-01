"""Copies only the website into site/, ready to upload. Notes, plans, drafts and tools stay on this computer.

    python tools/build-site.py
"""
import json, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / 'site'
ADDRESS = 'https://arthaat.pages.dev/'
LESSONS = re.findall(r"id: '(\d+-\d+)'", (ROOT / 'js/course.js').read_text(encoding='utf-8'))

HEADERS = """/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
"""
MISSING = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found: Arthaat</title>
<link rel="stylesheet" href="/mockups/day-1.css">
<link rel="stylesheet" href="/mockups/lesson.css">
<link rel="stylesheet" href="/mockups/start.css">
</head>
<body>
<div class="page"><main>
  <header class="mast"><p>Arthaat <b lang="mr">अर्थात</b></p></header>
  <h1>There’s no page at this address</h1>
  <p class="lead">Check the link, or go to the start page.</p>
  <p class="go"><a class="button" href="/">Go to the start page</a></p>
</main></div>
</body>
</html>
"""


def files():
    yield 'index.html'
    yield from ('mockups/lesson.html', 'mockups/day-1.css', 'mockups/lesson.css', 'mockups/start.css', 'mockups/menu.css')
    for folder, pattern in (('js', '*.js'), ('fonts', '*')):
        yield from (p.relative_to(ROOT).as_posix() for p in sorted((ROOT / folder).glob(pattern)))
    for lesson in LESSONS:
        yield f'lessons/{lesson}.json'
        index = ROOT / f'audio/{lesson}/index.json'
        if index.exists():
            yield index.relative_to(ROOT).as_posix()
            data = json.loads(index.read_text(encoding='utf-8'))
            story = json.loads((ROOT / f'lessons/{lesson}.json').read_text(encoding='utf-8'))['read']['story']
            names = set(data['lines'].values()) | ({data['story']} if data['storyText'] == '\n'.join(story) else set())
            yield from (f'audio/{lesson}/{name}' for name in sorted(names))


if __name__ == '__main__':
    if SITE.exists():
        shutil.rmtree(SITE)
    for name in files():
        target = SITE / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / name, target)
    (SITE / '_headers').write_text(HEADERS, encoding='utf-8', newline='\n')
    (SITE / '404.html').write_text(MISSING, encoding='utf-8', newline='\n')
    # The feedback inbox runs in the worker, and only for its own address. Everything else is plain files.
    shutil.copyfile(ROOT / 'server/worker.js', SITE / '_worker.js')
    (SITE / '_routes.json').write_text('{"version": 1, "include": ["/api/*"], "exclude": []}\n', encoding='utf-8', newline='\n')
    # For Google: every lesson has its own address.
    pages = [ADDRESS, *(f'{ADDRESS}mockups/lesson?lesson={lesson}' for lesson in LESSONS)]
    (SITE / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{p}</loc></url>\n' for p in pages) + '</urlset>\n', encoding='utf-8', newline='\n')
    (SITE / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {ADDRESS}sitemap.xml\n', encoding='utf-8', newline='\n')
    all_files = [p for p in SITE.rglob('*') if p.is_file()]
    print(f'{len(all_files)} files, {sum(p.stat().st_size for p in all_files) / 1e6:.1f} MB, lessons {", ".join(LESSONS)}: {SITE}')
