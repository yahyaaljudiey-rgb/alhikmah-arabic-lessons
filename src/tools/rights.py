"""Inject copyright meta + visible rights footer into lesson HTML files (idempotent)."""
import re, sys, pathlib
RIGHTS = ('المحتوى مأخوذ من كتاب «العربية بين يديك» — المستوى الثاني، الجزء الثاني، كتاب الطالب. '
          'جميع حقوق الكتاب ونصوصه وتسجيلاته محفوظة لناشره (العربية للجميع). '
          'التصميم التفاعلي والرسوم: الأستاذ يحيى الجديعي — أكاديمية الحكمة © 2026، للاستعمال التعليمي غير التجاري.')
META = ('<meta name="author" content="يحيى الجديعي — Al-Hikmah Kids Academy">'
        '<meta name="copyright" content="' + RIGHTS.replace('"', '&quot;') + '">')
FOOT = ('<div class="hk-rights" role="contentinfo" style="all:initial;display:block;box-sizing:border-box;'
        'max-width:1100px;margin:28px auto 0;padding:14px 18px 96px;text-align:center;direction:rtl;'
        'font:500 14px/1.9 \'NaskhL\',\'Noto Naskh Arabic\',\'Amiri\',serif;color:#5a6273;'
        'border-top:1px solid #e3e0d6;position:relative;z-index:1">' + RIGHTS +
        ' <a href="../LICENSE.md" style="color:#5a6273">الترخيص</a></div>')
def apply(p, foot=FOOT):
    s = p.read_text(encoding='utf-8')
    s = re.sub(r'<meta name="author"[^>]*>|<meta name="copyright"[^>]*>', '', s)
    s = re.sub(r'<div class="hk-rights".*?</div>', '', s, flags=re.S)
    s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + META, 1)
    i = s.rfind('</body>')
    s = s[:i] + foot + s[i:]
    p.write_text(s, encoding='utf-8')
if __name__ == '__main__':
    for a in sys.argv[1:]:
        apply(pathlib.Path(a)); print('ok', a)
