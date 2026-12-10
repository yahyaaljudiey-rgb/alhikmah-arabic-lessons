"""بناء دروس الوحدة ١٥: يجمع القالب + الهوية + المحرّك + الرسوم + الخطوط + الصوت في ملف HTML مستقل.
الاستعمال: python3 src/build.py 189 190 ...  (بلا أرقام: كل ما في src/lessons)
"""
import base64, json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent
SRC = R / 'src'
sys.path.insert(0, str(SRC / 'tools'))
import rights  # noqa: E402

UNITS = {9: 'الوحدة ٩: العالَمُ قَرْيَةٌ صَغيرَة', 10: 'الوحدة ١٠: النَّظافَة', 11: 'الوحدة ١١: الإسْلام', 12: 'الوحدة ١٢: الشَّباب', 13: 'الوحدة ١٣: العالَمُ الإسْلامِيّ', 14: 'الوحدة ١٤: الأمْن', 15: 'الوحدة ١٥: التَّلَوُّث', 16: 'الوحدة ١٦: الطّاقَة'}
ICON = {9: '🌐', 10: '🫧', 11: '✨', 12: '🌟', 13: '⭐', 14: '🕊️', 15: '🌱', 16: '⚡'}

def b64(p): return base64.b64encode(pathlib.Path(p).read_bytes()).decode()

def fonts(ruqaa=False):
    f = SRC / 'fonts'
    css = (f'@font-face{{font-family:"AmiriL";src:url(data:font/woff2;base64,{b64(f/"AmiriL-400.woff2")}) format("woff2");font-weight:400;font-display:swap}}'
           f'@font-face{{font-family:"AmiriL";src:url(data:font/woff2;base64,{b64(f/"AmiriL-700.woff2")}) format("woff2");font-weight:700;font-display:swap}}'
           f'@font-face{{font-family:"NaskhL";src:url(data:font/woff2;base64,{b64(f/"NaskhL-400_700.woff2")}) format("woff2");font-weight:400 700;font-display:swap}}')
    if ruqaa:
        css += f'@font-face{{font-family:"ArefRuqaa";src:url(data:font/woff2;base64,{b64(f/"ArefRuqaa-400.woff2")}) format("woff2");font-display:swap}}'
    return css

def audio(key):
    src = SRC / 'audio' / f'{key}.mp3'
    out = SRC / 'audio' / 'enc' / f'{key}.mp3'
    out.parent.mkdir(exist_ok=True)
    if not out.exists() or out.stat().st_mtime < src.stat().st_mtime:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-ac', '1', '-ar', '22050', '-b:a', '48k', str(out)], check=True)
    return 'data:audio/mpeg;base64,' + b64(out)

def build(key):
    t = (SRC / 'lessons' / f'{key}.html').read_text(encoding='utf-8')
    meta = json.loads(re.search(r'<!--META(.*?)-->', t, re.S).group(1))
    t = re.sub(r'<!--META.*?-->\s*', '', t, flags=re.S)
    unit = int(meta.get('unit', 15))
    top = (f'<header class="u-top"><span class="em" data-art="emblem"></span><div><b>{meta["title"]}</b>'
           f'<small>{UNITS[unit]} · الدرس {meta["num"]} · {meta["kind"]}</small></div>'
           f'<div class="u-dots" id="dots"></div><span class="u-score" id="score" data-i="{ICON[unit]}">{ICON[unit]} ٠</span></header>')
    nav = ('<nav class="u-nav" aria-label="التنقل بين الشاشات"><button type="button" id="prev">السّابِق</button>'
           '<span id="pos"></span><button type="button" class="pri" id="nxt">التّالي</button></nav>')
    head = ('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{meta["title_plain"]} — الدرس {meta["num"]}</title>'
            f'<meta name="description" content="{meta["desc"]}">')
    css = fonts(meta.get('ruqaa', False)) + (R / 'units' / f'{unit}.css').read_text(encoding='utf-8') + (R / 'units' / 'base.css').read_text(encoding='utf-8')
    extra = SRC / f'art{unit}.js'
    js = (SRC / 'art.js').read_text(encoding='utf-8') + '\n' + (extra.read_text(encoding='utf-8') + '\n' if extra.exists() else '') + (SRC / 'shell.js').read_text(encoding='utf-8')
    js += "\ndocument.querySelectorAll('[data-art]').forEach(e=>{const k=e.dataset.art;e.innerHTML=k==='emblem'?ART.emblem():ART.S[k]()});\n"
    t = t.replace('{{HEAD}}', head).replace('{{CSS}}', css).replace('{{TOP}}', top).replace('{{NAV}}', nav).replace('{{JS}}', js)
    t = re.sub(r'\{\{AUDIO:(\w+)\}\}', lambda m: audio(m.group(1)), t)
    assert '{{' not in t, re.findall(r'\{\{[^}]*\}\}', t)
    out = R / 'lessons' / f'{key}.html'
    out.write_text(t, encoding='utf-8')
    rights.apply(out)
    print(f'{key}: {out.stat().st_size/1024:.0f} KB')

if __name__ == '__main__':
    keys = sys.argv[1:] or sorted(p.stem for p in (SRC / 'lessons').glob('*.html'))
    for k in keys: build(k)
