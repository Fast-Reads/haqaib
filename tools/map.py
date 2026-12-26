#!/usr/bin/env python3
"""Regenerates CODE-MAP.md from the files listed in src.html.
Run after adding/renaming a file: python3 tools/map.py
Descriptions live in DESC below; a new file without a description gets '?' — add one here."""
import re, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESC = {
 'qibla':'qibla compass page, opened from the prayer times page (data-qbl); true-north fix with WMM2025; location saved in hqQbl','qibla-css':'styles of the qibla button and compass page',
 'masbaha':'prayer beads inside «طمأنينة»: tap moves one bead, count above, chosen target, saved in S.msb','masbaha-css':'styles of the prayer beads page',
 'learn-fresh':'«ماذا في الحقائب؟» in home order with grouped bags and their doors, updated texts, hides زاد اليوم when off','learn-fresh-css':'styles for grouped rows in «ماذا في الحقائب؟»',
 'tokens':'colour tokens (--k-*) used everywhere','theme-engine':'app colours chosen by the user (palettes, derived colours); runs first',
 'hqbg':'optional page backgrounds (patterns)','main-base':'base CSS variables, body, fonts','main-home-bag':'home screen + bag page',
 'main-feed':'card feed (slides) basics','main-shell':'main look of cards, buttons, end card, sheets','main-hifz-mode':'memorisation mode (وضع الحفظ)',
 'main-paper':'«paper» theme + Naskh, puzzles paper, trip labels','main-fixes':'many small later CSS fixes (heavy bag, no-share, exam note, version)',
 'suwar':'DATA b15 «السُّوَر» (Quran pages for reading/hifz) as window.XBAGS','hf-last':'«last memorised» box','lightonly':'force light colour scheme',
 'flowers':'flower icon colours per theme','read-designs':'FLW flower svg + reading designs helpers',
 'bags-b1':'DATA: const BG (card backgrounds) + BAGS with b1 «كأنّك معه ﷺ»','b2-prizes':'DATA: PRIZES + b2 (prizes bag «حقيبةٌ ثقيلة»)',
 'b3-iqtarabat':'DATA b3 «اقتربت الساعة»','b4-114':'DATA b4 «١١٤» (surah intros) + SUWAR2','b5-fainni-qarib':'DATA b5 «فإنّي قريب» (6 dua titles d1–d6)',
 'sunan-list':'DATA SL «سننُ يومك» list','b6-sunna':'DATA b6 «سنّةٌ تعود»','b7-tamaneena':'DATA b7 «طمأنينة»: أذكار الصباح h0 + المساء h1',
 'b8-jannah':'DATA b8 «فيها ما تشتهي الأنفس»','b9-qif-huna':'DATA b9 «قِف هنا» (random verse)',
 'state':'ENGINE: storage S/save, helpers (ar, shuffle, isQ…), progress, trip, learn sheet','home-bag':'ENGINE: home(), mix picker, bag() page',
 'prizes':'ENGINE: hijri date, today\'s prizes, prize drawing (prizes() itself is in prizes-2)','adhkar':'ENGINE: today(), tasbih, adhkar cards zk* (zkHTML, zkTap, zkPrep)',
 'cards':'ENGINE: story/chat/match/spot/challenge cards, slideHTML (card type → html), drawCard, levels','review':'ENGINE: order cards, spaced review (srs*), withReview',
 'b10-puzzle':'DATA: PATHS, PZL + b10 «استراحة المسافر» (puzzles)','b17-bayna-daffatayn':'DATA b17 «بينَ الدفّتين»',
 'puzzles':'ENGINE: puzzle games (gs, slz, mm, ph, wd, cn, tl), cnt()','b12-nahnu-naqus':'DATA b12 «نحن نقصُّ عليك» (prophets\' stories)',
 'b13-mudgha':'DATA b13 «المُضغة»','b11-rattil':'DATA b11 «ورتِّل» (tajweed)','b14-illa-ma-saa':'DATA b14 «إلّا ما سعى»',
 'levels-cards':'ENGINE: levels (lvLocked…), tree/flip/num/build/gate cards, mus/tale/dua/sum/sort html','road-sunan-about':'ENGINE: travellers\' road, «سننُ يومك» screen, play(), about',
 'gloss':'ENGINE+DATA: word meanings (GLS, HGLS), gwPop, glossAll','flow':'ENGINE: run() builds a title\'s feed, daily feed, enter/advance/answer, end() card',
 'events':'ENGINE: the main click handler (data-* buttons)','fixes-1':'DATA patches: XBAGS merge, b1 g9, b14 najjar, colours, de-dup, b11 tajweed extra, disputed adhkar filter',
 'b7-nawm-ruqya':'DATA b7 «طمأنينة»: أذكار النوم h2 + الرقية h3','fixes-2':'DATA patches: b11 تلاوة حيّة, b2 renamed «حقيبةٌ ثقيلة»',
 'prizes-2':'ENGINE: prizes() page, pzOpts, prize, pzReveal (current versions)','boot':'ENGINE: start (daily feed or home) + new-day check. HQ_DAILY_OFF=true hides «زاد اليوم» (set false to bring it back)',
 'hifz':'memorisation mode for b15 surahs','story-yusuf':'story «يوسف» player','sysback':'phone back button = on-screen back',
 'sw-register':'registers sw.js','seerah-hijra':'seerah story «الهجرة» (data+player)','seerah-madina':'seerah story «المدينة»','seerah-badr':'seerah story «بدر»',
 'seerah-uhud':'seerah story «أحد»','seerah-ahzab':'seerah story «الأحزاب»','seerah-hudaybiya':'seerah story «الحديبية»','seerah-makka':'seerah story «فتح مكّة»',
 'keepsakes':'story keepsakes in «رحلتي»','road-off':'flags: travellers\' road hidden (HQ_ROAD_OFF), library «مكتبتي» hidden (HQ_LIB_OFF)','rewards':'rewards: books on the shelf, library «مكتبتي», cups, challenges, «بقي سؤال…» end messages (big IIFE)',
 'install':'«add to home screen» banner','stats':'goatcounter events','seerah-bag':'adds bag «على خُطاه ﷺ» (bs)','swipe-cue':'swipe hint in stories',
 'theme-ui':'page «ألوان التطبيق» (palettes, backgrounds, own colours)','hqnav':'scroll hint + first-open guide sheet per bag (steps())',
 'seerah-gloss':'seerah stories: arrows + word meanings','nabi-merge':'home: one bag «مع النبي ﷺ» (bs, b1, b6)','sura-merge':'home: one bag «١١٤» (b4, b11, b12); also hides b15 tile (b15 lives in طمأنينة, see hifz-b7)',
 'last-merge':'home: one bag «المحطّة الأخيرة» (b3, b8)','seerah-play':'seerah stories more interactive (questions for adults)','fit-text':'«اختر نهايتك» text fit',
 'zahi-motion':'theme «زاهي»: card entry motion','zahi-font':'theme «زاهي»: Baloo font','card-ux':'card text sizes','vols':'library volumes look',
 'wordmark':'home title wordmark per theme','theme-bag':'home bag icon per theme','read-designs-css':'reading designs CSS','pzh-big':'puzzle header look',
 'salat':'prayer times page «مواقيت الصلاة»','title-hier':'title sizes on bag pages','lib-link':'«مكتبتي» link on home','opt-designs':'answer options look (stickers)',
 'quran-font':'verses in ﴿﴾ get the Quran font','rihlat-big':'«رحلات» / b17 big card designs','rihlat-hub':'home bag «رحلات» (level 2 bags)',
 'bag-order':'order of bags on home (ORD)','nx-dir':'next arrow direction','zk-dir':'adhkar: vertical/horizontal swipe','zk-align':'adhkar text: justify unless it leaves gaps wider than .6em, then center (.zta)','rihlat-pass':'«رحلات» behind a password until reviewed (PASS_ON); hqRihKey2; also decrypts books/*.enc','bd-book':'b17 «بين الدفّتين»: gear on the bag icon, reading mode «بطاقات»/«الكتاب كاملًا» (hqBdMode); full book from books/bayna-daffatayn.enc, loaded on demand; progress hqBdBook','zk-calm':'طمأنينة: «تصميم البطاقات» ملوّن/هادئ (white book-like page) in «إعدادات الأذكار», hqZkSkin, html[data-zs=calm]','worlds':'a world of its own inside each remaining bag (cards only, bag lists stay the same): b13 growing light, b9 verse first with a colour per verse, b6 sky of the day per title, b4 mushaf frame, b11 voice wave, b12 land per story, b10 courtyard; html[data-wd][data-wt]','worlds':'a world of its own inside each remaining bag (cards only, bag lists stay the same): b13 growing light, b9 verse first with a colour per verse, b6 sky of the day per title, b4 mushaf frame, b11 voice wave, b12 land per story, b10 courtyard; html[data-wd][data-wt]','mudgha-motion':'b13 «المُضغة»: thin light strands with a slow passing glint; still with reduced motion','mudgha-tashkeel':'b13 vowel marks: full on verses and hadiths only, 1-2 marks on easily misread words, none elsewhere (shadda kept)','tashkeel':'vowel-marks rule: hqTashkeel(bag,{hd,bw,keep}) = full marks on verses/hadiths only, 1-2 on easily misread words, none elsewhere (shadda kept); b14 texts here','rest':'«استراحة المسافر» (b10): five games belt/word/tags/lamp/line; content is collected from all BAGS at play time (POOLS), so new bags join by themselves; locked b17 stays out until opened; replaces pzlHome','rest-extra':'DATA «استراحة المسافر»: optional hand-written extras for the five games (REST_EXTRA); rest:0 on a card/title/bag keeps it out','saa-map':'b14 «إلّا ما سعى» map look «خريطة السعي»: bag page = stations on one route over contour lines; inside: contour ground, route across the top that advances with the cards, ink opening cards',
    'last-wow':'«المحطّة الأخيرة» night scene hub (portals: animated hourglass + glowing garden gate) and b3 «اقتربت الساعة» night/sand cards with progress hourglass',
    'b2-looks':'b2 «حقيبةٌ ثقيلة» honey look (Tpl-24): ticket «عملٌ خفيف ← أجرٌ ثقيل», list cards; alt looks gold/terra via localStorage hq-pzv',
    'b1-center':'b1 «كأنّك معه ﷺ» centered text, smaller decoration, bigger text on normal phones',
    'b12-read':'b12 «نحن نقصُّ عليك» reading font like «بين الدفّتين», bigger text (tale 22, ayah 26, question 27, sum 20), no shrink; Yusuf story text bigger',
    'b1-read':'b1 «كأنّك معه ﷺ» reading font like «بين الدفّتين» (Noto Naskh / Scheherazade), no text shrinking',
    'b1-looks':'b1 «كأنّك معه ﷺ» look «فسيفساء» (Tpl-15): diamond rows, coloured title box per title, white cards with navy border; sits on 131 b1-design','b1-design':'b1 «كأنّك معه ﷺ» design «نعناع» (header box + footer on every card), colour per title hub/g1–g9','du-yad':'b5 «فإنّي قريب»: titles d7–d21 from the book «من يدعوني؟» (no duplicates), colours reuse d1–d6','zk-order':'أذكار الصباح والمساء: user order from «إعدادات الأذكار» (drag/arrows, reset), saved hqZkOrd_h0/h1, applied in zkPrep','quran-one':'one Quran font (Amiri Quran) everywhere: overrides LONG-READ and the طمأنينة theme for .qa/.mub','n114':'«١١٤» title (home tile + hub) in Reem Kufi, Arabic digits kept','time-digits':'clock and prayer times in English digits (IBM Plex digits only); dates stay Arabic','zk-show':'طمأنينة: text always shown, fit to card; settings sheet behind the bag icon (view + sahih/all)',
 'long-read':'long texts in Naskh','dua-tash':'b5 duas vowelled + word meanings','sl-tash':'«سننُ يومك» vowelled + meanings','zk-theme':'طمأنينة card design (ورد اليوم, Ruqaa title…)',
 'zk-split':'طمأنينة: الإخلاص والمعوّذتان each on its own card','zk-basmala':'طمأنينة: basmala on its own line','du-lav':'b5 «فإنّي قريب» design, colour per title d1–d6',
 'b8-garden':'b8 design «ربيع», colour per title','du-flow':'b5: smooth move to the next title (bridge slide) + no «رجوع إلى الحقيبة» on end card',
 'sura-bag-font':'b15 «السور» bag page (one read/hifz switch, one row per surah): titles in real Amiri (HQ Amiri)',
 'suwar-madina':'b15 «السُّوَر» verses (reading pages + hifz) in the Madinah mushaf font DigitalKhatt (fonts/)',
 'sura-read':'b15 «السور» reading pages: calm page, verse number glued to its last word, closer lines, readable sub-title',
 'hifz-b7':'b15 «السور» opens from a last row inside طمأنينة (b7); its back goes to طمأنينة',
}
h = open(os.path.join(R, 'src.html'), encoding='utf8').read()
files = [f.split('?')[0] for f in re.findall(r'(?:href|src)="((?:css|js)/[^"]+)"', h)]
def key(f):
    k = re.sub(r'^\d+-', '', os.path.basename(f)).rsplit('.', 1)[0]
    return k + '-css' if (k + '-css') in DESC and f.endswith('.css') else k
rows = []; defs = {}; wraps = {}; bags = {}
for f in files:
    s = open(os.path.join(R, f), encoding='utf8').read()
    rows.append((f, len(s.encode()) // 1024, DESC.get(key(f), '?')))
    if f.endswith('.js'):
        iife = re.match(r'\s*(?:/\*[^*]*\*/)?\s*\(\s*(?:function\s*\(\)|\(\)\s*=>)', s)
        if not iife:  # top-level functions are global; inside an IIFE they are private
            for m in re.finditer(r'(?m)^\s*(?:async\s+)?function\s+(\w+)\s*\(', s): defs.setdefault(m.group(1), []).append(f)
        for m in re.finditer(r'(?<![\w.$])(?:window\.)?(\w+)\s*=\s*(?:async\s+)?function\b', s):
            n = m.group(1)
            if n in defs or re.search(r'(?:const|let|var)\s+_\w*\s*=\s*(?:window\.)?%s\b' % n, s): wraps.setdefault(n, []).append(f)
    for b in set(re.findall(r"""['"](b\d{1,2}|bs)['"]""", s)): bags.setdefault(b, []).append(f)
o = ['# CODE-MAP — حقائب المسافر', '',
 'Read this first. Open only the file you need. Load order = order in `src.html` (the number prefix shows it). `index.html` and `dist/` are generated by `tools/release.py`: never edit them.',
 'All files are classic scripts sharing one global scope: a later file may wrap a function of an earlier one (`const _x=x; x=function(){…_x()…}`), so check **Wrapped in** below before editing a function.', '',
 '## Rules', '',
 '- `js/data/` = content (bags, cards). `js/core/` = the engine (was one big script, split in order). `js/feat/` = later features/patches, each self-contained. `css/` = styles, same order as before.',
 '- Release: `python3 tools/release.py N` builds `index.html` from `src.html`: joins the files into a few bundles in `dist/` (same order, content unchanged), gives each a content-hash `?v=`, sets `sw.js` version + offline list. Run it after every change, or the app keeps the old files. Unchanged bundles keep their link, so phones download only what changed.',
 '- Test locally: open `src.html` (loads the files one by one, no build needed) or `index.html` after release.py.',
 '- New feature: add `css/NNN-name.css` / `js/feat/NNN-name.js` (next number), link it at the end of `src.html`, add a line to DESC in `tools/map.py`, run `python3 tools/map.py`.',
 '- A bag\'s content can be changed by several files: see **Bags** below.',
 '- Switched off for now: «زاد اليوم» (daily feed) via `HQ_DAILY_OFF=true` in `js/core/048-boot.js` (set false to bring it back); travellers\' road via `HQ_ROAD_OFF` and library «مكتبتي» via `HQ_LIB_OFF` (saved progress kept; «رحلتي» comes back for review/hifz/restart), both in `js/feat/061-road-off.js`.', '',
 '## Files', '', '| file | KB | what |', '|---|---:|---|']
o += ['| `%s` | %d | %s |' % r for r in rows]
o += ['', '## Bags (files that mention each bag id)', '']
for b in sorted(bags, key=lambda x: (x != 'bs', int(x[1:]) if x[1:].isdigit() else 0)):
    o.append('- **%s**: %s' % (b, ', '.join('`%s`' % os.path.basename(x) for x in bags[b])))
o += ['', '## Global functions that later files wrap or replace (defined in → changed in)', '', 'Other functions: grep `function NAME` in js/core.', '']
for n in sorted(set(defs) | set(wraps)):
    d = defs.get(n, []); w = wraps.get(n, [])
    if not w: continue
    o.append('- `%s`: %s%s' % (n, ', '.join('`%s`' % os.path.basename(x) for x in d) or '—', (' → ' + ', '.join('`%s`' % os.path.basename(x) for x in w)) if w else ''))
open(os.path.join(R, 'CODE-MAP.md'), 'w', encoding='utf8').write('\n'.join(o) + '\n')
miss = [r[0] for r in rows if r[2] == '?']
print('CODE-MAP.md: %d files, %d wrapped functions%s' % (len(rows), len(wraps), ('; no description: ' + ', '.join(miss)) if miss else ''))
