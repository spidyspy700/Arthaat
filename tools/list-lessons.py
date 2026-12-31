# puts every written lesson into js/course.js, in order
import re,pathlib
c=pathlib.Path('js/course.js'); s=c.read_text(encoding='utf-8'); i=s.index("  { id: '2-1'") if "  { id: '2-1'" in s else s.index('];',s.index('export const lessons')); j=s.index('];',i)
smart=lambda t: re.sub(r'(^|\s)"',r'\1“',t.replace("'",'’')).replace('"','”')
rows=[]
for p in sorted(pathlib.Path('lessons/source').glob('*.txt'),key=lambda p:[int(x) for x in p.stem.split('-')]):
    # Stop at a gap so a preview cannot skip an unfinished chapter.
    counts = [int(n) for n in re.findall(r"^  \['[^']+', (\d+),", s, re.M)]
    chapter, lesson = map(int, p.stem.split('-'))
    if sum(counts[1:chapter-1]) + lesson != len(rows) + 1:
        break
    t=re.search(r'^title (.*?) \|',p.read_text(encoding='utf-8'),re.M).group(1); rows.append(f"  {{ id: '{p.stem}', title: '{smart(t)}' }},\n")
c.write_text(s[:i]+''.join(rows)+s[j:],encoding='utf-8',newline='\n')
