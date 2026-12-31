"""Turns the short scripts in lessons/source/ into the lesson files the site shows.

    python tools/build-lessons.py            all of them
    python tools/build-lessons.py 2-1 2-2    only these

Lessons 1-1 to 1-4 were written by hand and have no script. How to write a script: docs/WRITING-LESSONS.md
"""
import itertools, json, random, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE, OUT, FAIR = ROOT / 'lessons/source', ROOT / 'lessons', ROOT / 'tests/fair'
NAMES = {'I', 'I’m', 'I’ve', 'I’ll', 'I’d', 'Rohan', 'Meera', 'Aisha', 'Sagar', 'Tanvi', 'Pune', 'Mumbai', 'Nashik', 'Nagpur', 'Satara', 'Kolhapur', 'Alibag', 'English', 'Marathi', 'Aaji', 'Kabir', 'Neha', 'Dr',
         'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Diwali', 'Mr', 'Ms', 'Indian', 'India', 'Goa', 'Konkan', 'Delhi', 'Ganpati', 'Omkar', 'Priya', 'Nikhil', 'Kulkarni', 'Joshi', 'Patil', 'Deshpande'}


def smart(t):
    t = t.strip().replace("'", '’')
    t = re.sub(r'(^|[\s(\[/—*])"', r'\1“', t)
    return t.replace('"', '”')


def expand(t):
    """“[a/b] cat[s/]” gives every sentence it can mean, the first choice first."""
    bits = re.split(r'\[([^\]]*)\]', t)
    choices = [[b] if i % 2 == 0 else b.split('/') for i, b in enumerate(bits)]
    out = []
    for combo in itertools.product(*choices):
        s = re.sub(r'\s+([,.?!])', r'\1', re.sub(r'\s+', ' ', ''.join(combo))).strip()
        s = s[:1].upper() + s[1:]
        if s not in out:
            out.append(s)
    return out


def answers(field):
    out = []
    for one in field.split(' // '):
        out += [a for a in expand(smart(one)) if a not in out]
    if len(out) > 600:
        raise ValueError(f'{len(out)} answers: too many choices in {field[:60]}')
    return out


def low(w):
    first = re.split(r'[ ’]', w)[0].strip(',.?!')
    return w if first in NAMES or first == 'I' or re.match(r'I’', w) else w[:1].lower() + w[1:]


class Script:
    def __init__(self, path):
        self.id = path.stem
        self.lines = [(n, l.rstrip()) for n, l in enumerate(path.read_text(encoding='utf-8').splitlines(), 1) if l.strip() and not l.startswith('//')]
        self.fair, self.i = {}, 0

    def fail(self, n, why):
        raise SystemExit(f'{self.id}, line {n}: {why}')

    def take(self):
        n, line = self.lines[self.i]
        self.i += 1
        key, _, rest = line.partition(' ')
        return n, key, [p.strip() for p in rest.split(' | ')]

    def peek(self):
        return self.lines[self.i][1].partition(' ')[0] if self.i < len(self.lines) else None

    def exercise(self, n, key, f, qid):
        """c: choose, a: arrange, f: correct a sentence, s: say it from Marathi."""
        try:
            if key == 'c':
                options = []
                while self.peek() in ('*', '-'):
                    m, k, o = self.take()
                    if len(o) != 2:
                        self.fail(m, 'an option is “text | reason”')
                    options.append({'text': smart(o[0]), 'reason': smart(o[1]), '_': k == '*'})
                if sum(o['_'] for o in options) != 1:
                    self.fail(n, 'one option needs a star')
                random.Random(self.id + qid + f[0]).shuffle(options)
                q = {'id': qid, 'type': 'choose', 'ask': smart(f[0]), 'correct': [o['_'] for o in options].index(True), 'options': [{'text': o['text'], 'reason': o['reason']} for o in options]}
                if len(f) > 1:
                    q['quote'] = smart(f[1]); q['quoteMr'] = bool(re.search(r'[\u0900-\u097f]', f[1]))
            elif key == 'a':
                tiles = [smart(p) for p in f[1].split(';')]
                full = ' '.join(tiles)
                full = full[:1].upper() + full[1:]
                accepted = [full] + ([a for a in answers(f[3]) if a != full] if len(f) > 3 else [])
                parts = [re.sub(r'[.,?!]+$', '', t) for t in tiles]
                parts[0] = low(parts[0])
                plain = lambda s: re.sub(r'[.,?!]', '', s).lower()
                rng, mixed = random.Random(self.id + qid), parts[:]
                for _ in range(200):
                    rng.shuffle(mixed)
                    if plain(' '.join(mixed)) not in {plain(a) for a in accepted} and mixed[0] != parts[0]:
                        break
                q = {'id': qid, 'type': 'arrange', 'ask': 'Put this in English', 'quote': smart(f[0]), 'quoteMr': True, 'parts': mixed, 'accepted': accepted, 'reason': smart(f[2])}
            else:
                mr = key == 's'
                q = {'id': qid, 'type': 'type', 'ask': smart(f[3]) if len(f) > 3 else ('Say this in English' if mr else 'Correct this sentence'), 'quote': smart(f[0]), **({'quoteMr': True} if mr else {}), 'accepted': answers(f[1]), 'reason': smart(f[2])}
        except (IndexError, ValueError) as e:
            self.fail(n, e)
        while self.peek() in ('ok', 'no', '@'):
            _, k, rest = self.take()
            if k == '@':
                q['checks'] = rest[0].split()
            else:
                self.fair.setdefault(qid, [[], []])[k == 'no'] += [x for r in rest for x in answers(r)]
        return q


def lesson(s):
    d = {'id': s.id, 'chapter': int(s.id.split('-')[0])}
    goal = {'menu': 'What you’ll learn'}
    ideas, here, part, count = [], None, 'goal', {}
    d['goal'] = goal
    q_home, prefix, whole = None, '', None

    def next_id(p):
        count[p] = count.get(p, 0) + 1
        return f'{p}{count[p]}'

    while s.i < len(s.lines):
        n, k, f = s.take()
        g = [smart(x) for x in f]
        try:
            if k == 'title':
                d['title'], d['titleMr'] = g
            elif k == 'order':  # order new: understand, compare, the rule once; then use it (docs/WRITING-LESSONS.md)
                d['compareFirst'] = f[0] == 'new'
            elif k == 'scene':
                goal['scene'] = f[0]
            elif k == 'lead' and part == 'goal':
                goal['lead'] = g[0]
            elif k == 'tense':  # where this lesson sits in the tense table: “simple:past, continuous:past”
                goal['tenses'] = [x.strip().split(':') for x in g[0].split(',')]
            elif k == 'contrast':
                goal['contrast'] = g
            elif k == 'hook':
                options = [(o.lstrip('*'), o.startswith('*')) for o in g[1:3]]
                random.Random(s.id).shuffle(options)
                goal['hook'] = {'mr': g[0], 'options': [o for o, _ in options], 'correct': [r for _, r in options].index(True)}
            elif k == 'hookloom':
                goal['hook']['loom'] = loom(s, n, g)
            elif k == 'hookwhy':
                goal['hook']['why'] = g[0]
            elif k == '=':
                part = 'idea'
                here = {'id': f[0], 'menu': g[5] if len(g) > 5 else re.split(r'[:,] ', g[1])[0], 'title': g[1], 'titleMr': g[2], 'art': f[4], '_mark': g[3]}
                here.update(avoid=[], grow=[])
                here['try'] = []
                ideas.append(here)
                q_home, prefix = here['try'], 'abcdefgh'[len(ideas) - 1] if len(ideas) < 4 else 'g'
            elif k == 'm':
                here['model'] = {'mr': g[0], 'en': g[1], **({'notice': g[2]} if len(g) > 2 else {})}
                here['grow'].append({'en': g[1], 'mr': g[0]})
            elif k == 'l':
                here['understand'] = {'loom': loom(s, n, g)}
            elif k in ('u', 'v'):
                here['understand']['mr' if k == 'u' else 'en'] = g[0]
            elif k == 'also':
                here['understand']['also'] = g
            elif k == 'k':
                here['takeaway'] = g
            elif k == 'g':
                here['grow'].append({'en': g[0], 'add': g[1], 'note': g[2], 'mr': g[3]})
            elif k in ('x', 'X'):
                here['avoid'].append({'wrong': g[0], 'right': g[1], 'why': g[2], 'mr': g[3], **({'fluent': True} if k == 'X' else {}),
                                      **({'labels': ['Could be better', 'Better']} if g[4:] == ['better'] else {})})  # correct English, only weaker
            elif k == 'hd':
                here['heard'] = {'lead': g[0], 'rows': []}
            elif k == 'hr':
                here['heard']['rows'].append(g)
            elif k == '+':
                part = f[0]
                if part == 'map':  # the tense table (js/tenses.js): title, Marathi title, drawing, lead, Marathi note; then questions
                    d['map'] = {'menu': g[1], 'title': g[1], 'titleMr': g[2], 'art': f[3], 'lead': g[4], 'noteMr': g[5], 'ask': []}
                    q_home, prefix = d['map']['ask'], 'm'
                elif part == 'whole':
                    goal['whole'] = {'title': g[1], 'lead': g[2], 'rows': []}
                elif part == 'read':
                    d['read'] = {'menu': f'Story: {low(g[1])}', 'title': g[1], 'art': f[2], 'lead': g[3], 'story': [], 'gloss': [], 'ask': []}
                    q_home, prefix = d['read']['ask'], 'd'
                elif part == 'words':
                    d['words'] = {'menu': 'Eight word partners', 'title': 'Eight word partners', 'art': 'cards', 'lead': g[1] if len(g) > 1 else 'These words go together in English. In many of them, Marathi picks a different partner. You’ve met all eight in this lesson.', 'list': [], 'ask': []}
                    q_home, prefix = d['words']['ask'], 'w'
                elif part == 'write':
                    d['write'] = {'menu': 'Your own words', 'title': g[1], 'art': f[2], 'lead': g[3], 'versions': [], 'plan': [], 'checks': []}
                elif part == 'speak':
                    d['speak'] = {'menu': 'Say it aloud', 'title': g[1], 'art': 'mic', 'lead': g[2], 'plan': [], 'checks': []}
                elif part == 'test':
                    d['testLead'] = g[1] if len(g) > 1 else 'Three from today, and two from earlier lessons.'
                    d['test'] = []
                    q_home, prefix = d['test'], 't'
                elif part == 'revision':
                    d['revision'] = {'recall': [], 'fresh': []}
                    q_home, prefix = d['revision']['fresh'], 'f'
                else:
                    s.fail(n, f'no such part: {part}')
            elif k == 'b':
                row = {'text': g[0]}
                if len(g) > 1:
                    row.update(note=g[1], lesson=f[2]) if len(g) > 2 else row.update(note=g[1])
                goal['whole']['rows'].append(row)
            elif k == 'p':
                d['read']['story'].append(' | '.join(g))
            elif k == 'gl':
                d['read']['gloss'].append(g)
            elif k == 'j':
                d['read']['jokeMr'] = g[0]
            elif k == 'w':
                d['words']['list'].append({'en': g[0], 'mr': g[1], 'pair': g[2], 'place': 'the lesson', 'seen': g[3], 'example': g[4]})
            elif k == 'from':  # lesson 60: starts from what was written in lesson 1, or from these if nothing is saved
                d['write']['before'] = g
            elif k == 't':
                d['write']['versions'].append({'name': g[0], 'task': g[1], 'model': []})
            elif k == 'y':
                d['write']['versions'][-1]['model'].append(g[0])
            elif k == 'n':
                d[part]['plan'].append(g)
            elif k == 'h':
                d[part]['checks'].append(g[0])
            elif k in ('sp', 'sq'):
                d['speak']['plain' if k == 'sp' else 'polished'] = g
            elif k == 'sm':
                d['speak']['mr'] = g[0]
            elif k == 'r':
                d['revision']['recall'].append({'id': next_id('r'), 'idea': f[0], 'ask': g[1], 'answer': g[2], 'mr': g[3]})
            elif k in 'cafs' and len(k) == 1:
                q_home.append(s.exercise(n, k, f, next_id(prefix)))
            else:
                s.fail(n, f'unknown line: {k}')
        except (IndexError, KeyError, TypeError, ValueError) as e:
            s.fail(n, f'{type(e).__name__}: {e}')
    goal['can'] = [{'idea': i['id'], 'mark': i.pop('_mark'), 'en': i['title'], 'mr': i['titleMr']} for i in ideas]
    best = ideas[-1]['grow'][-1]
    goal['build'] = {'en': best['en'], 'mr': best['mr']}
    order = ['id', 'chapter', 'compareFirst', 'title', 'titleMr', 'goal', 'map', 'ideas', 'read', 'words', 'write', 'speak', 'testLead', 'test', 'revision']
    d['ideas'] = ideas
    return {k: d[k] for k in order if k in d}


def loom(s, n, g):
    """“mr;mr > en;en > 0-1 1-0! ^1”: which words go together. “!” is the thread that matters most, “^” the marked English word."""
    mr, en, pairs = g[0].split(' > ')
    out = {'mr': [x.strip() for x in mr.split(';')], 'en': [x.strip() for x in en.split(';')], 'pairs': []}
    for p in pairs.split():
        if p[0] == '^':
            out['pick'] = int(p[1:])
        else:
            a, b = p.rstrip('!').split('-')
            if int(a) >= len(out['mr']) or int(b) >= len(out['en']):
                s.fail(n, f'no such word: {p}')
            out['pairs'].append([int(a), int(b)] + (['key'] if p.endswith('!') else []))
    if 'pick' not in out:
        s.fail(n, 'mark one English word with ^')
    return out


def chapter_test(s):
    d = {'id': s.id, 'kind': 'test', 'chapter': int(s.id.split('-')[0])}
    d['goal'] = {'menu': 'Before you start', 'mr': 'इथे गुण नाहीत आणि पास-नापासही नाही. कोणत्या गोष्टी तुम्ही स्वतःहून वापरू शकता आणि कोणत्या पुन्हा पहायला हव्यात, एवढंच यातून कळेल.',
                 'early': 'Does this chapter feel familiar? You can take the test before the lessons, and then open only the lessons you need.'}
    d['questions'], d['screens'] = [], []
    way, ways, own = None, [], None
    while s.i < len(s.lines):
        n, k, f = s.take()
        g = [smart(x) for x in f]
        try:
            if k == 'kind':
                continue
            if k == 'title':
                d['title'], d['titleMr'] = g
            elif k == 'scene':
                d['goal']['scene'] = f[0]
            elif k == 'lead':
                d['goal']['lead'] = g[0]
            elif k == 'screen':
                d['screens'].append({'id': 'questions' if not d['screens'] else f'questions-{len(d["screens"]) + 1}', 'title': g[0], **({'lead': g[1]} if len(g) > 1 else {}), 'questions': []})
            elif k in ('c', 'a', 'f', 's'):
                q = s.exercise(n, k, f, f'q{len(d["questions"]) + 1}')
                if len(q.get('checks', [])) != 2:
                    s.fail(n, 'a test question needs “@ lesson step”')
                d['questions'].append(q)
                d['screens'][-1]['questions'].append(q['id'])
            elif k == 'write':
                d['write'] = {'menu': 'A real task', 'title': g[0], 'art': f[1], 'lead': g[2], 'versions': [{'name': 'Message', 'task': g[3], 'model': []}], 'plan': [], 'checks': []}
            elif k == 'y':
                d['write']['versions'][0]['model'].append(g[0])
            elif k == 'n':
                d['write']['plan'].append(g)
            elif k == 'h':
                d['write']['checks'].append(g[0])
            elif k == 'way':
                way = {'id': f'way{len(ways) + 1}', 'mr': g[0], 'plain': g[1], 'ask': g[2], 'fits': f[3], 'lines': []}
                ways.append(way)
            elif k in ('wp', 'ww'):
                way['lines'].append({'kind': 'polished' if k == 'wp' else 'witty', 'text': g[0], 'fits': g[1]})
            elif k == 'wy':
                random.Random(way['mr']).shuffle(way['lines'])
                way['why'] = g[0]
            elif k == 'own':
                own = {'title': 'Now one of your own', 'mr': g[0], 'lead': 'Say this thought plainly, and then with polish. If something witty comes to you, write that too.',
                       'ours': {'plain': g[1], 'polished': g[2], 'witty': g[3]}, 'note': g[4], 'takeaway': [g[5], g[6]]}
            elif k == 'later':
                d['later'] = f[0].split()
            elif k == 'ready':
                d['_ready'] = g[0]
            else:
                s.fail(n, f'unknown line: {k}')
        except (IndexError, KeyError, TypeError, ValueError) as e:
            s.fail(n, f'{type(e).__name__}: {e}')
    count = len(d['questions'])
    d['goal']['parts'] = [[f'{NUMBER[count]} questions', 'मराठीत विचार, इंग्रजीत वाक्य. थोड्या चुका दुरुस्त करा.', f'{count} min'], ['A real task', d['write'].pop('_mr', 'खरं काम, तुमच्या शब्दांत.'), '12 min'],
                          ['One thought, three ways', 'एकच विचार: साधा, सफाईदार आणि मिश्किल.', '7 min'], ['What to do next', 'काय जमलं, काय पुन्हा पहायचं.', '3 min']]
    d['ways'] = {'menu': 'One thought, three ways', 'title': 'One thought, three ways', 'art': 'bubble', 'lead': 'All three lines are correct. The skill is to choose the one that suits the moment.', 'list': ways, 'own': own}
    d['result'] = {'menu': 'What to do next', 'title': 'What you can use now', 'ready': d.pop('_ready'), 'few': 'The marked steps are worth another look first.',
                   'notYet': 'Look at the marked steps first. Each link opens the exact place in the lesson.', 'open': 'Answer the remaining questions to see the whole picture.'}
    return d


NUMBER = dict(zip(range(6, 21), 'Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty'.split()))


def slips(name, o, path=''):
    """The small slips the tests stop at one by one, all listed at once."""
    if isinstance(o, dict):
        opts = o.get('options')
        if isinstance(opts, list) and opts and isinstance(opts[0], dict) and 'text' in opts[0]:
            n = lambda x: len(x['text'].split())
            right, wrong = [n(x) for x in opts if x.get('correct') or x.get('right')], [n(x) for x in opts if not (x.get('correct') or x.get('right'))]
            if right and wrong and max(right) > max(wrong) + 1:
                print(f'  !! {name} {path}: the right option is too long: {[x["text"] for x in opts]}')
        for k, v in o.items():
            slips(name, v, f'{path}/{k}')
        u = o.get('understand')
        for k in ('mr', 'en'):
            t = u.get(k, '') if isinstance(u, dict) else ''
            if isinstance(t, str) and len(re.findall(r'[.?!…]+(?=[”’*]*(?:\s|$))', t)) > 3:
                print(f'  !! {name} {path}/understand/{k}: more than three sentences')
    elif isinstance(o, list):
        for i, v in enumerate(o):
            slips(name, v, f'{path}/{i}')
    elif isinstance(o, str):
        m = re.findall(r'\*\*(.+?)\*\*', o)
        if m and (len(m) > 3 or len(''.join(m)) > .8 * len(o)):
            print(f'  !! {name} {path}: too much is marked: {o[:90]}')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    wanted = sys.argv[1:] or sorted((p.stem for p in SOURCE.glob('*.txt')), key=lambda i: [int(x) for x in i.split('-')])
    for name in wanted:
        s = Script(SOURCE / f'{name}.txt')
        d = chapter_test(s) if s.lines[0][1].startswith('kind test') else lesson(s)
        (OUT / f'{name}.json').write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        (FAIR / f'{name}.json').write_text(json.dumps(s.fair, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        print(name, d['title'])
        slips(name, d)
