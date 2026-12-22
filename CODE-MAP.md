# CODE-MAP — حقائب المسافر

Read this first. Open only the file you need. Load order = order in `index.html` (the number prefix shows it).
All files are classic scripts sharing one global scope: a later file may wrap a function of an earlier one (`const _x=x; x=function(){…_x()…}`), so check **Wrapped in** below before editing a function.

## Rules

- `js/data/` = content (bags, cards). `js/core/` = the engine (was one big script, split in order). `js/feat/` = later features/patches, each self-contained. `css/` = styles, same order as before.
- Release: `python3 tools/release.py N` (sets `sw.js` version and every `?v=N` in index.html, rebuilds the offline list). Without it phones may keep old files.
- New feature: add `css/NNN-name.css` / `js/feat/NNN-name.js` (next number), link it at the end of `index.html`, add a line to DESC in `tools/map.py`, run `python3 tools/map.py`.
- A bag's content can be changed by several files: see **Bags** below.
- Switched off for now: «زاد اليوم» (daily feed) via `HQ_DAILY_OFF=true` in `js/core/048-boot.js` (set false to bring it back); travellers' road via `HQ_ROAD_OFF` in `js/feat/061-road-off.js`.

## Files

| file | KB | what |
|---|---:|---|
| `css/001-tokens.css` | 0 | colour tokens (--k-*) used everywhere |
| `js/feat/002-theme-engine.js` | 5 | app colours chosen by the user (palettes, derived colours); runs first |
| `css/003-hqbg.css` | 2 | optional page backgrounds (patterns) |
| `css/004-main-base.css` | 1 | base CSS variables, body, fonts |
| `css/005-main-home-bag.css` | 5 | home screen + bag page |
| `css/006-main-feed.css` | 7 | card feed (slides) basics |
| `css/007-main-shell.css` | 44 | main look of cards, buttons, end card, sheets |
| `css/008-main-hifz-mode.css` | 6 | memorisation mode (وضع الحفظ) |
| `css/009-main-paper.css` | 8 | «paper» theme + Naskh, puzzles paper, trip labels |
| `css/010-main-fixes.css` | 9 | many small later CSS fixes (heavy bag, no-share, exam note, version) |
| `js/feat/011-suwar.js` | 72 | DATA b15 «السُّوَر» (Quran pages for reading/hifz) as window.XBAGS |
| `css/012-hf-last.css` | 1 | «last memorised» box |
| `css/013-lightonly.css` | 0 | force light colour scheme |
| `css/014-flowers.css` | 0 | flower icon colours per theme |
| `js/feat/015-read-designs.js` | 10 | FLW flower svg + reading designs helpers |
| `js/data/016-bags-b1.js` | 30 | DATA: const BG (card backgrounds) + BAGS with b1 «كأنّك معه ﷺ» |
| `js/data/017-b2-prizes.js` | 18 | DATA: PRIZES + b2 (prizes bag «حقيبةٌ ثقيلة») |
| `js/data/018-b3-iqtarabat.js` | 10 | DATA b3 «اقتربت الساعة» |
| `js/data/019-b4-114.js` | 32 | DATA b4 «١١٤» (surah intros) + SUWAR2 |
| `js/data/020-b5-fainni-qarib.js` | 29 | DATA b5 «فإنّي قريب» (6 dua titles d1–d6) |
| `js/data/021-sunan-list.js` | 37 | DATA SL «سننُ يومك» list |
| `js/data/022-b6-sunna.js` | 15 | DATA b6 «سنّةٌ تعود» |
| `js/data/023-b7-tamaneena.js` | 25 | DATA b7 «طمأنينة»: أذكار الصباح h0 + المساء h1 |
| `js/data/024-b8-jannah.js` | 10 | DATA b8 «فيها ما تشتهي الأنفس» |
| `js/data/025-b9-qif-huna.js` | 11 | DATA b9 «قِف هنا» (random verse) |
| `js/core/026-state.js` | 10 | ENGINE: storage S/save, helpers (ar, shuffle, isQ…), progress, trip, learn sheet |
| `js/core/027-home-bag.js` | 16 | ENGINE: home(), mix picker, bag() page |
| `js/core/028-prizes.js` | 5 | ENGINE: hijri date, today's prizes, prize drawing (prizes() itself is in prizes-2) |
| `js/core/029-adhkar.js` | 6 | ENGINE: today(), tasbih, adhkar cards zk* (zkHTML, zkTap, zkPrep) |
| `js/core/030-cards.js` | 14 | ENGINE: story/chat/match/spot/challenge cards, slideHTML (card type → html), drawCard, levels |
| `js/core/031-review.js` | 2 | ENGINE: order cards, spaced review (srs*), withReview |
| `js/data/032-b10-puzzle.js` | 3 | DATA: PATHS, PZL + b10 «استراحة المسافر» (puzzles) |
| `js/data/033-b17-bayna-daffatayn.js` | 132 | DATA b17 «بينَ الدفّتين» |
| `js/core/034-puzzles.js` | 25 | ENGINE: puzzle games (gs, slz, mm, ph, wd, cn, tl), cnt() |
| `js/data/035-b12-nahnu-naqus.js` | 165 | DATA b12 «نحن نقصُّ عليك» (prophets' stories) |
| `js/data/036-b13-mudgha.js` | 19 | DATA b13 «المُضغة» |
| `js/data/037-b11-rattil.js` | 16 | DATA b11 «ورتِّل» (tajweed) |
| `js/data/038-b14-illa-ma-saa.js` | 19 | DATA b14 «إلّا ما سعى» |
| `js/core/039-levels-cards.js` | 11 | ENGINE: levels (lvLocked…), tree/flip/num/build/gate cards, mus/tale/dua/sum/sort html |
| `js/core/040-road-sunan-about.js` | 10 | ENGINE: travellers' road, «سننُ يومك» screen, play(), about |
| `js/core/041-gloss.js` | 57 | ENGINE+DATA: word meanings (GLS, HGLS), gwPop, glossAll |
| `js/core/042-flow.js` | 11 | ENGINE: run() builds a title's feed, daily feed, enter/advance/answer, end() card |
| `js/core/043-events.js` | 5 | ENGINE: the main click handler (data-* buttons) |
| `js/data/044-fixes-1.js` | 16 | DATA patches: XBAGS merge, b1 g9, b14 najjar, colours, de-dup, b11 tajweed extra, disputed adhkar filter |
| `js/data/045-b7-nawm-ruqya.js` | 26 | DATA b7 «طمأنينة»: أذكار النوم h2 + الرقية h3 |
| `js/data/046-fixes-2.js` | 4 | DATA patches: b11 تلاوة حيّة, b2 renamed «حقيبةٌ ثقيلة» |
| `js/core/047-prizes-2.js` | 7 | ENGINE: prizes() page, pzOpts, prize, pzReveal (current versions) |
| `js/core/048-boot.js` | 0 | ENGINE: start (daily feed or home) + new-day check. HQ_DAILY_OFF=true hides «زاد اليوم» (set false to bring it back) |
| `js/feat/049-hifz.js` | 24 | memorisation mode for b15 surahs |
| `js/feat/050-story-yusuf.js` | 21 | story «يوسف» player |
| `js/feat/051-sysback.js` | 1 | phone back button = on-screen back |
| `js/feat/052-sw-register.js` | 0 | registers sw.js |
| `js/feat/053-seerah-hijra.js` | 57 | seerah story «الهجرة» (data+player) |
| `js/feat/054-seerah-madina.js` | 47 | seerah story «المدينة» |
| `js/feat/055-seerah-badr.js` | 84 | seerah story «بدر» |
| `js/feat/056-seerah-uhud.js` | 94 | seerah story «أحد» |
| `js/feat/057-seerah-ahzab.js` | 84 | seerah story «الأحزاب» |
| `js/feat/058-seerah-hudaybiya.js` | 72 | seerah story «الحديبية» |
| `js/feat/059-seerah-makka.js` | 92 | seerah story «فتح مكّة» |
| `js/feat/060-keepsakes.js` | 4 | story keepsakes in «رحلتي» |
| `js/feat/061-road-off.js` | 0 | flag: travellers' road hidden (HQ_ROAD_OFF) |
| `js/feat/062-rewards.js` | 171 | rewards: books on the shelf, library «مكتبتي», cups, challenges, «بقي سؤال…» end messages (big IIFE) |
| `css/063-install.css` | 1 | «add to home screen» banner |
| `js/feat/064-install.js` | 3 | «add to home screen» banner |
| `js/feat/065-stats.js` | 0 | goatcounter events |
| `css/066-seerah-bag.css` | 0 | adds bag «على خُطاه ﷺ» (bs) |
| `js/feat/067-seerah-bag.js` | 1 | adds bag «على خُطاه ﷺ» (bs) |
| `css/068-swipe-cue.css` | 0 | swipe hint in stories |
| `js/feat/069-swipe-cue.js` | 1 | swipe hint in stories |
| `js/feat/070-theme-ui.js` | 45 | page «ألوان التطبيق» (palettes, backgrounds, own colours) |
| `js/feat/071-hqnav.js` | 11 | scroll hint + first-open guide sheet per bag (steps()) |
| `js/feat/072-seerah-gloss.js` | 80 | seerah stories: arrows + word meanings |
| `js/feat/073-nabi-merge.js` | 6 | home: one bag «مع النبي ﷺ» (bs, b1, b6) |
| `js/feat/074-sura-merge.js` | 5 | home: one bag «١١٤» (b4, b11, b12); also hides b15 tile (b15 lives in طمأنينة, see hifz-b7) |
| `js/feat/075-last-merge.js` | 4 | home: one bag «المحطّة الأخيرة» (b3, b8) |
| `js/feat/076-seerah-play.js` | 15 | seerah stories more interactive (questions for adults) |
| `js/feat/077-fit-text.js` | 0 | «اختر نهايتك» text fit |
| `js/feat/078-zahi-motion.js` | 1 | theme «زاهي»: card entry motion |
| `js/feat/079-zahi-font.js` | 6 | theme «زاهي»: Baloo font |
| `css/080-card-ux.css` | 1 | card text sizes |
| `css/081-vols.css` | 0 | library volumes look |
| `css/082-wordmark.css` | 0 | home title wordmark per theme |
| `css/083-theme-bag.css` | 0 | home bag icon per theme |
| `css/084-read-designs.css` | 3 | reading designs CSS |
| `css/085-pzh-big.css` | 0 | puzzle header look |
| `css/086-salat.css` | 12 | prayer times page «مواقيت الصلاة» |
| `js/feat/087-salat.js` | 53 | prayer times page «مواقيت الصلاة» |
| `css/088-title-hier.css` | 0 | title sizes on bag pages |
| `js/feat/089-lib-link.js` | 0 | «مكتبتي» link on home |
| `css/090-opt-designs.css` | 3 | answer options look (stickers) |
| `js/feat/091-opt-designs.js` | 0 | answer options look (stickers) |
| `css/092-quran-font.css` | 0 | verses in ﴿﴾ get the Quran font |
| `js/feat/093-quran-font.js` | 2 | verses in ﴿﴾ get the Quran font |
| `css/094-rihlat-big.css` | 60 | «رحلات» / b17 big card designs |
| `js/feat/095-rihlat-hub.js` | 7 | home bag «رحلات» (level 2 bags) |
| `js/feat/096-bag-order.js` | 1 | order of bags on home (ORD) |
| `css/097-nx-dir.css` | 0 | next arrow direction |
| `css/098-zk-dir.css` | 0 | adhkar: vertical/horizontal swipe |
| `js/feat/099-zk-dir.js` | 2 | adhkar: vertical/horizontal swipe |
| `css/100-zk-show.css` | 2 | طمأنينة: text always shown, fit to card; settings sheet behind the bag icon (view + sahih/all) |
| `js/feat/101-zk-show.js` | 6 | طمأنينة: text always shown, fit to card; settings sheet behind the bag icon (view + sahih/all) |
| `css/102-long-read.css` | 1 | long texts in Naskh |
| `css/103-dua-tash.css` | 0 | b5 duas vowelled + word meanings |
| `js/feat/104-dua-tash.js` | 1 | b5 duas vowelled + word meanings |
| `js/feat/105-sl-tash.js` | 4 | «سننُ يومك» vowelled + meanings |
| `css/106-zk-theme.css` | 14 | طمأنينة card design (ورد اليوم, Ruqaa title…) |
| `js/feat/107-zk-theme.js` | 9 | طمأنينة card design (ورد اليوم, Ruqaa title…) |
| `js/feat/108-zk-split.js` | 1 | طمأنينة: الإخلاص والمعوّذتان each on its own card |
| `css/109-zk-basmala.css` | 0 | طمأنينة: basmala on its own line |
| `js/feat/110-zk-basmala.js` | 0 | طمأنينة: basmala on its own line |
| `css/111-du-lav.css` | 8 | b5 «فإنّي قريب» design, colour per title d1–d6 |
| `js/feat/112-du-lav.js` | 3 | b5 «فإنّي قريب» design, colour per title d1–d6 |
| `css/113-b8-garden.css` | 11 | b8 design «ربيع», colour per title |
| `js/feat/114-b8-garden.js` | 3 | b8 design «ربيع», colour per title |
| `css/115-du-flow.css` | 1 | b5: smooth move to the next title (bridge slide) + no «رجوع إلى الحقيبة» on end card |
| `js/feat/116-du-flow.js` | 2 | b5: smooth move to the next title (bridge slide) + no «رجوع إلى الحقيبة» on end card |
| `css/117-sura-read.css` | 2 | b15 «الصُّحُف المكرّمة» reading pages: calm page, verse number glued to its last word, closer lines, readable sub-title |
| `css/120-quran-one.css` | 0 | one Quran font (Amiri Quran) everywhere: overrides LONG-READ and the طمأنينة theme for .qa/.mub |
| `css/121-n114.css` | 0 | «١١٤» title (home tile + hub) in Reem Kufi, Arabic digits kept |
| `css/122-time-digits.css` | 1 | clock and prayer times in English digits (IBM Plex digits only); dates stay Arabic |
| `js/feat/118-sura-read.js` | 2 | b15 «الصُّحُف المكرّمة» reading pages: calm page, verse number glued to its last word, closer lines, readable sub-title |
| `js/feat/119-hifz-b7.js` | 2 | b15 «الصُّحُف المكرّمة» opens from a last row inside طمأنينة (b7); its back goes to طمأنينة |
| `css/124-zk-order.css` | 4 | أذكار الصباح والمساء: user order from «إعدادات الأذكار» (drag/arrows, reset), saved hqZkOrd_h0/h1, applied in zkPrep |
| `js/feat/125-zk-order.js` | 10 | أذكار الصباح والمساء: user order from «إعدادات الأذكار» (drag/arrows, reset), saved hqZkOrd_h0/h1, applied in zkPrep |
| `css/123-sura-bag-font.css` | 0 | b15 «الصُّحُف المكرّمة» bag page (surah list, read/hifz rows) in Noto Naskh |

## Bags (files that mention each bag id)

- **bs**: `053-seerah-hijra.js`, `054-seerah-madina.js`, `055-seerah-badr.js`, `056-seerah-uhud.js`, `057-seerah-ahzab.js`, `058-seerah-hudaybiya.js`, `059-seerah-makka.js`, `067-seerah-bag.js`, `071-hqnav.js`, `073-nabi-merge.js`
- **b1**: `016-bags-b1.js`, `026-state.js`, `040-road-sunan-about.js`, `044-fixes-1.js`, `062-rewards.js`, `067-seerah-bag.js`, `073-nabi-merge.js`
- **b2**: `017-b2-prizes.js`, `026-state.js`, `043-events.js`, `044-fixes-1.js`, `046-fixes-2.js`, `096-bag-order.js`
- **b3**: `018-b3-iqtarabat.js`, `026-state.js`, `039-levels-cards.js`, `040-road-sunan-about.js`, `044-fixes-1.js`, `075-last-merge.js`
- **b4**: `019-b4-114.js`, `026-state.js`, `040-road-sunan-about.js`, `044-fixes-1.js`, `074-sura-merge.js`
- **b5**: `020-b5-fainni-qarib.js`, `026-state.js`, `040-road-sunan-about.js`, `044-fixes-1.js`, `062-rewards.js`, `096-bag-order.js`, `112-du-lav.js`, `116-du-flow.js`
- **b6**: `022-b6-sunna.js`, `026-state.js`, `040-road-sunan-about.js`, `044-fixes-1.js`, `073-nabi-merge.js`
- **b7**: `023-b7-tamaneena.js`, `026-state.js`, `034-puzzles.js`, `044-fixes-1.js`, `045-b7-nawm-ruqya.js`, `062-rewards.js`, `071-hqnav.js`, `096-bag-order.js`, `101-zk-show.js`, `108-zk-split.js`, `119-hifz-b7.js`, `125-zk-order.js`
- **b8**: `024-b8-jannah.js`, `026-state.js`, `039-levels-cards.js`, `040-road-sunan-about.js`, `042-flow.js`, `044-fixes-1.js`, `075-last-merge.js`, `114-b8-garden.js`
- **b9**: `025-b9-qif-huna.js`, `026-state.js`, `040-road-sunan-about.js`, `044-fixes-1.js`, `096-bag-order.js`
- **b10**: `026-state.js`, `032-b10-puzzle.js`, `044-fixes-1.js`, `096-bag-order.js`
- **b11**: `026-state.js`, `037-b11-rattil.js`, `039-levels-cards.js`, `040-road-sunan-about.js`, `042-flow.js`, `044-fixes-1.js`, `046-fixes-2.js`, `071-hqnav.js`, `074-sura-merge.js`
- **b12**: `026-state.js`, `035-b12-nahnu-naqus.js`, `039-levels-cards.js`, `040-road-sunan-about.js`, `042-flow.js`, `044-fixes-1.js`, `050-story-yusuf.js`, `062-rewards.js`, `074-sura-merge.js`
- **b13**: `026-state.js`, `036-b13-mudgha.js`, `038-b14-illa-ma-saa.js`, `039-levels-cards.js`, `040-road-sunan-about.js`, `044-fixes-1.js`, `096-bag-order.js`
- **b14**: `026-state.js`, `038-b14-illa-ma-saa.js`, `039-levels-cards.js`, `044-fixes-1.js`, `096-bag-order.js`
- **b15**: `011-suwar.js`, `026-state.js`, `044-fixes-1.js`, `062-rewards.js`, `071-hqnav.js`, `074-sura-merge.js`, `119-hifz-b7.js`
- **b16**: `026-state.js`, `044-fixes-1.js`, `096-bag-order.js`
- **b17**: `026-state.js`, `033-b17-bayna-daffatayn.js`, `044-fixes-1.js`, `095-rihlat-hub.js`

## Global functions that later files wrap or replace (defined in → changed in)

Other functions: grep `function NAME` in js/core.

- `bag`: `027-home-bag.js` → `049-hifz.js`, `050-story-yusuf.js`, `053-seerah-hijra.js`, `054-seerah-madina.js`, `055-seerah-badr.js`, `056-seerah-uhud.js`, `057-seerah-ahzab.js`, `058-seerah-hudaybiya.js`, `059-seerah-makka.js`, `062-rewards.js`, `065-stats.js`, `067-seerah-bag.js`, `071-hqnav.js`, `112-du-lav.js`, `114-b8-garden.js`
- `duaHTML`: `039-levels-cards.js` → `104-dua-tash.js`, `112-du-lav.js`
- `end`: `042-flow.js` → `062-rewards.js`, `107-zk-theme.js`, `116-du-flow.js`
- `fitAll`: `042-flow.js` → `099-zk-dir.js`, `101-zk-show.js`, `107-zk-theme.js`, `107-zk-theme.js`, `112-du-lav.js`, `114-b8-garden.js`
- `home`: `027-home-bag.js` → `049-hifz.js`, `062-rewards.js`, `070-theme-ui.js`, `087-salat.js`, `089-lib-link.js`
- `learn`: `026-state.js` → `062-rewards.js`
- `musHTML`: `039-levels-cards.js` → `118-sura-read.js`
- `road`: `040-road-sunan-about.js` → `062-rewards.js`
- `roadAt`: `040-road-sunan-about.js` → `062-rewards.js`
- `run`: `042-flow.js` → `095-rihlat-hub.js`, `099-zk-dir.js`, `107-zk-theme.js`, `112-du-lav.js`, `114-b8-garden.js`, `116-du-flow.js`, `118-sura-read.js`
- `slideHTML`: `030-cards.js` → `107-zk-theme.js`
- `sunList`: `040-road-sunan-about.js` → `105-sl-tash.js`
- `taleHTML`: `039-levels-cards.js` → `095-rihlat-hub.js`, `095-rihlat-hub.js`, `114-b8-garden.js`
- `trip`: `026-state.js` → `060-keepsakes.js`, `062-rewards.js`
- `zkHTML`: `029-adhkar.js` → `045-b7-nawm-ruqya.js`, `107-zk-theme.js`, `110-zk-basmala.js`
- `zkM`: `029-adhkar.js` → `045-b7-nawm-ruqya.js`, `101-zk-show.js`
- `zkPrep`: `029-adhkar.js` → `125-zk-order.js`
- `zkTap`: `029-adhkar.js` → `107-zk-theme.js`
