# build the given lessons, then show only what failed
cd "$(dirname "$0")/.."; python tools/list-lessons.py; python tools/build-lessons.py "$@" || exit 1
node --test 2>&1 | python -c "
import sys,re
sys.stdin.reconfigure(encoding='utf-8'); sys.stdout.reconfigure(encoding='utf-8')
t=sys.stdin.read(); i=t.find('failing tests:')
print(re.findall(r'. (?:pass|fail) \d+',t))
if re.search(r'fail [1-9]',t): import atexit,os; atexit.register(lambda: (sys.stdout.flush(), os._exit(1)))
if i>0:
    for b in t[i:].split('\ntest at')[1:]:
        L=[l.strip() for l in b.split('\n') if l.strip() and not re.match(r'\s*(at |generatedMessage|code:|operator|diff:|\[Symbol|\})',l)]
        print('--',' / '.join(L[1:9])[:900])
"
