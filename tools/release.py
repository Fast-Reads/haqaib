#!/usr/bin/env python3
"""رقم نسخة جديد للتطبيق: python3 tools/release.py 99

المصدر هو src.html (يربط ملفات css/ و js/ واحدًا واحدًا بترتيب تحميلها).
هذه الأداة تكتب منه index.html الذي يفتحه الناس، لكي يفتح التطبيق بسرعة:
- تجمع ملفات css/js في ملفّات قليلة داخل dist/ (بالترتيب نفسه، بلا أيّ تغيير في محتواها)
- تضع لكلّ ملفّ ?v=<بصمة محتواه>: الملفّ الذي لم يتغيّر يبقى رابطه كما هو، فلا يُنزَّل من جديد بعد التحديث
- تغيّر V في sw.js إلى haqaib-vN وتكتب قائمة CORE (للعمل بلا إنترنت)
لا تعدّل index.html يدويًّا: عدّل src.html ثم شغّل هذه الأداة. (src.html نفسه يعمل للتجربة على الحاسوب.)
"""
import re, sys, os, hashlib, glob

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
n = sys.argv[1] if len(sys.argv) > 1 else None
if not n or not n.isdigit(): sys.exit('اكتب رقم النسخة: python3 tools/release.py 99')
SRC, OUT, SW, DIST = (os.path.join(R, x) for x in ('src.html', 'index.html', 'sw.js', 'dist'))

# حدود قطع ملفات js في الجسم: تبدأ قطعة جديدة عند هذه الأرقام (الملفات الجديدة 126+ تدخل الأخيرة)
JS_CUTS = [33, 49, 62]

def H(b): return hashlib.sha256(b).hexdigest()[:10]
def rd(p): return open(os.path.join(R, p), 'rb').read()

# حماية: index.html مولَّد؛ إن عدّله أحدٌ يدويًّا نوقف بدل أن نمسح تعديله
if os.path.exists(OUT):
    cur = open(OUT, encoding='utf8').read()
    m = re.search(r'<!--build:([0-9a-f]+)-->', cur)
    if m and H(cur.replace(m.group(0), '<!--build:-->').encode()) != m.group(1):
        sys.exit('index.html عُدِّل يدويًّا. انقل التعديل إلى src.html ثم شغّل الأداة من جديد.')
    if not m and re.search(r'(?:href|src)="(?:css|js)/', cur) and 'dist/' not in cur:
        sys.exit('index.html قديم يربط الملفات واحدًا واحدًا. انقل ما فيه إلى src.html ثم شغّل الأداة.')

h = open(SRC, encoding='utf8').read()
TAG = re.compile(r'<link rel="stylesheet"(?P<attrs>[^>]*?) href="(?P<css>css/[^"?]+)"\s*/?>|<script src="(?P<js>js/[^"?]+)"></script>')
for m in TAG.finditer(h):
    f = m.group('css') or m.group('js')
    if not os.path.exists(os.path.join(R, f)): sys.exit('ملفّ غير موجود: ' + f)
left = re.findall(r'(?:href|src)="((?:css|js)/[^"]+)"', TAG.sub('', h))
if left: sys.exit('روابط بصيغة لا تعرفها الأداة في src.html: ' + ', '.join(left))

def num(f): return int(re.match(r'(\d+)', os.path.basename(f)).group(1))

for old in glob.glob(os.path.join(DIST, '*')): os.remove(old)
os.makedirs(DIST, exist_ok=True)

def write_bundle(name, files, kind):
    parts = []
    for f in files:
        s = rd(f).decode('utf8')
        parts.append(('/* ==== %s ==== */\n' % f) + s + ('\n;\n' if kind == 'js' else '\n'))
    b = ''.join(parts).encode('utf8')
    open(os.path.join(DIST, name), 'wb').write(b)
    return 'dist/%s?v=%s' % (name, H(b))

def single(f): return '%s?v=%s' % (f, H(rd(f)))

head, body = h.split('<body>', 1)

# الرأس: كلّ سلسلة متتالية من css بلا id تصير ملفًّا واحدًا؛ ما له id والسكربتات تبقى وحدها (برابط ببصمة)
out_head, k, pos, j = [], 0, 0, 0
toks = list(TAG.finditer(head))
while j < len(toks):
    m = toks[j]
    out_head.append(head[pos:m.start()])
    if m.group('css') and 'id=' not in m.group('attrs'):
        run = [m]
        while j + 1 < len(toks) and toks[j + 1].group('css') and 'id=' not in toks[j + 1].group('attrs') \
                and head[run[-1].end():toks[j + 1].start()].strip() == '':
            j += 1; run.append(toks[j])
        if len(run) == 1:
            out_head.append('<link rel="stylesheet"%s href="%s">' % (m.group('attrs'), single(m.group('css'))))
        else:
            k += 1
            out_head.append('<link rel="stylesheet" href="%s">' % write_bundle('head%d.css' % k, [x.group('css') for x in run], 'css'))
        pos = run[-1].end()
    elif m.group('css'):
        out_head.append('<link rel="stylesheet"%s href="%s">' % (m.group('attrs'), single(m.group('css')))); pos = m.end()
    else:
        out_head.append('<script src="%s"></script>' % single(m.group('js'))); pos = m.end()
    j += 1
out_head.append(head[pos:])
head = ''.join(out_head)

# الجسم: كلّ css في ملفّ واحد (مكان أوّل رابط css)، وكلّ js في قطع متتالية (مكان أوّل سكربت)
btoks = list(TAG.finditer(body))
if any('id=' in (m.group('attrs') or '') for m in btoks if m.group('css')): sys.exit('رابط css له id داخل الجسم: ضعه في الرأس')
bcss = [m.group('css') for m in btoks if m.group('css')]
bjs = [m.group('js') for m in btoks if m.group('js')]
chunks, cur = [], []
for f in bjs:
    if cur and any(num(cur[-1]) < c <= num(f) for c in JS_CUTS): chunks.append(cur); cur = []
    cur.append(f)
if cur: chunks.append(cur)
css_tag = '<link rel="stylesheet" href="%s">' % write_bundle('body.css', bcss, 'css') if bcss else ''
js_tags = '\n'.join('<script src="%s"></script>' % write_bundle('app%d.js' % (x + 1), c, 'js') for x, c in enumerate(chunks))
first_css = next((m for m in btoks if m.group('css')), None)
first_js = next((m for m in btoks if m.group('js')), None)
out, pos = [], 0
for m in btoks:
    out.append(body[pos:m.start()])
    if m is first_css: out.append(css_tag)
    if m is first_js: out.append(js_tags)
    pos = m.end()
out.append(body[pos:])
body = re.sub(r'\n\s*\n(\s*\n)+', '\n\n', ''.join(out))

page = head + '<body>' + body
page = page.replace('<head>', '<head>\n<!-- هذا الملفّ تكتبه tools/release.py من src.html. لا تعدّله يدويًّا. -->\n<meta name="hq-v" content="%s">' % n, 1)
page = page.replace('</html>', '<!--build:-->\n</html>', 1) if '</html>' in page else page + '<!--build:-->\n'
page = page.replace('<!--build:-->', '<!--build:%s-->' % H(page.encode()), 1)
open(OUT, 'w', encoding='utf8').write(page)

urls = re.findall(r'(?:href|src)="((?:css|js|dist)/[^"]+)"', page)
s = open(SW, encoding='utf8').read()
s = re.sub(r"const V='haqaib-v[^']*';", "const V='haqaib-v%s';" % n, s)
core = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/logo.svg"] + ['./' + u for u in urls]
s = re.sub(r"const CORE=\[[^\]]*\];", "const CORE=[" + ",".join("'%s'" % x for x in core) + "];", s)
open(SW, 'w', encoding='utf8').write(s)
size = sum(os.path.getsize(p) for p in glob.glob(os.path.join(DIST, '*')))
print('v%s: %d ملفًّا من src.html ← %d رابطًا في index.html (dist %d KB)' % (n, len(TAG.findall(h)), len(urls), size // 1024))
