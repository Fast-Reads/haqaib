#!/usr/bin/env python3
"""رقم نسخة جديد للتطبيق: python3 tools/release.py 86
- يغيّر V في sw.js إلى haqaib-v86
- يغيّر ?v=… في كلّ روابط css/js داخل index.html إلى ?v=86 (حتى لا يأخذ أحدٌ ملفًّا قديمًا من الكاش)
- يكتب قائمة CORE في sw.js من جديد بكلّ ملفات css/js المذكورة في index.html (للعمل بلا إنترنت)
"""
import re, sys, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
n = sys.argv[1] if len(sys.argv) > 1 else None
if not n or not n.isdigit(): sys.exit('اكتب رقم النسخة: python3 tools/release.py 86')
ip, sp = os.path.join(R, 'index.html'), os.path.join(R, 'sw.js')
h = open(ip, encoding='utf8').read()
h = re.sub(r'((?:href|src)="(?:css|js)/[^"?]+)\?v=[^"]*"', r'\1?v=%s"' % n, h)
open(ip, 'w', encoding='utf8').write(h)
files = re.findall(r'(?:href|src)="((?:css|js)/[^"]+)"', h)
for f in files:
    if not os.path.exists(os.path.join(R, f.split('?')[0])): sys.exit('ملفّ غير موجود: ' + f)
s = open(sp, encoding='utf8').read()
s = re.sub(r"const V='haqaib-v[^']*';", "const V='haqaib-v%s';" % n, s)
core = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/logo.svg"] + ['./' + f for f in files]
s = re.sub(r"const CORE=\[[^\]]*\];", "const CORE=[" + ",".join("'%s'" % x for x in core) + "];", s)
open(sp, 'w', encoding='utf8').write(s)
print('v%s: %d ملفًّا في index.html' % (n, len(files)))
