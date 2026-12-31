# edits: stdin holds "file" lines beginning with @ and pairs "old ||| new"
import sys
sys.stdin.reconfigure(encoding='utf-8'); sys.stdout.reconfigure(encoding='utf-8')
p=None
for line in sys.stdin.read().split('\n'):
    if not line.strip(): continue
    if line[0]=='@':
        p=line[1:].strip(); p=p if '/' in p or p.endswith('.md') else f'lessons/source/{p}.txt'; continue
    a,b=line.split(' ||| '); s=open(p,encoding='utf-8').read(); n=s.count(a)
    if n!=1: print('!!',p,n,a[:80]); continue
    open(p,'w',encoding='utf-8',newline='\n').write(s.replace(a,b))
