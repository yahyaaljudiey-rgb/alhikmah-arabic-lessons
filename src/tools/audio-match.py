"""يقارن نص كل سطر متزامن (data-s/data-e) في قالب الدرس بتفريغ الصوت في المدة نفسها، ويطبع الفروق بالكلمات.
الاستعمال: python3 src/tools/audio-match.py 189 /tmp/189.stt [إزاحة_بالثواني]"""
import re, sys, html, difflib
key, stt = sys.argv[1], sys.argv[2]; off = float(sys.argv[3]) if len(sys.argv) > 3 else 0
t = open(f'src/lessons/{key}.html', encoding='utf-8').read()
def norm(s):
    s = html.unescape(re.sub(r'<[^>]+>', ' ', s))
    s = re.sub(r'[ً-ْٰـ]', '', s)
    s = re.sub('[أإآٱ]', 'ا', s).replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي')
    s = s.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789'))
    s = re.sub(r'[^\w\s]', ' ', s)
    s = re.sub(r'(?<!\S)و\s+', 'و', s)
    return [w for w in s.split() if w not in ('ﷺ',)]
segs = []
for l in open(stt, encoding='utf-8'):
    p = l.rstrip('\n').split('\t')
    if len(p) >= 3: segs.append((float(p[0]) - off, float(p[1]) - off, p[2]))
def elements(t):
    for m in re.finditer(r'<(div|span|p|li|tr)\b[^>]*?data-s="([\d.]+)"[^>]*?data-e="([\d.]+)"[^>]*>', t):
        tag, depth, i = m.group(1), 1, m.end()
        for x in re.finditer(r'<(/?)%s\b[^>]*>' % tag, t[i:]):
            depth += -1 if x.group(1) else 1
            if depth == 0:
                yield m.group(2), m.group(3), t[i:i + x.start()]; break
lines = list(elements(t)) + re.findall(r"\[\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*['\"`]([^'\"`]{8,})['\"`]", t)
seen = set()
for s, e, body in lines:
    s, e = float(s), float(e)
    if (s, e) in seen: continue
    seen.add((s, e))
    a = norm(re.sub(r'<span class="who">.*?</span>', '', body))
    b = norm(' '.join(x[2] for x in segs if x[0] < e - .3 and x[1] > s + .3))
    sm = difflib.SequenceMatcher(None, a, b)
    ops = [(o, ' '.join(a[i1:i2]), ' '.join(b[j1:j2])) for o, i1, i2, j1, j2 in sm.get_opcodes() if o != 'equal']
    if ops:
        print(f'{s:6.1f}-{e:6.1f}  ratio={sm.ratio():.2f}')
        for o, x, y in ops: print(f'    {o:7} نص: «{x}»   صوت: «{y}»')
