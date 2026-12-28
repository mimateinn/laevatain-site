# Independent review — frozen revision r3

- Review ID: `site-polish-2026-12-29-r3`
- Reviewer: pending dispatch (fresh read-only subagent, leaf)
- Frozen site revision: `7e0310ed6a823327da139328ca10f02135cc450a` (`main`, tree `d1b51792312d5987087b5f41ca144c05b42cb948`); docs/evidence commits follow without changing site files
- Live artifact: https://laevatain.dev/ (GitHub Pages, HTTPS enforced)

## Artifact digest (SHA-256)

```
719fe2fa5fe6b8e0200ccc47a3939328a54dbc6dfe0f4212ccce3e3524bc0f9b  index.html
3a8ebc4e6ae21e8357f6487686fc43836a09a4299911ef1296c09c74c2560b51  styles.css
41a997acafadd55ae0a360dd8cca5679f677edb331867b696349ae87b6cb75a9  main.js
0e66637ed351465ded8c0fde18707f1315cd387b9cbe45a71a93d160441fe8ee  CNAME
5607e35ff7e1f1292012365144357be6efe768a95ac6e51becb326a1f36e3411  favicon.svg
962ba593b008771b59c2fd3267c207c6f07fe1034d37e1f80edea89ddad0c1fc  README.md
20c3117c06df3421e293128e1dc8db3f4293c39f6c0aa7658341b59d123c40af  robots.txt
7d9d447986082c037ac90cb02048fcc4b374fb26853ba1e588e79343ec275231  sitemap.xml
8bca98181108c530704e7e80095abae6d35f2778f161633d4aa26903ef090b83  404.html
```

Live `index.html` and `styles.css?v=4` SHA-256 matched local at freeze.

## Changes made since r2 (`076a199` / site `56852e1`)

Response to independent re-review r2 (`CHANGES_REQUIRED`, no critical/major findings):

- **M1 — Stationfront alt corrected**: now `"Night aerial view of a dense Shinjuku cityscape with glowing streets in Stationfront"` (no longer calls the tower Tokyo Tower).
- **M2 — 404 nested-path fix**: `404.html` now uses root-absolute `/favicon.svg`, `/styles.css?v=4` and `/`. Verified on live nested URL `/a/b/c`.
- **M3 — tap targets & caption sizes**: `.brand`, `.contact-email`, `.foot-link` raised to min-height 44 px (nav links already 44 px); genre 0.9 rem (14.4 px), footer 0.88 rem, hero caption 0.86 rem, section/band captions 0.92 rem.
- **S1 — Stationfront tone**: shadows lifted (brightness ×1.30, contrast ×1.12, saturation ×1.15) and max variant recompressed to 299 KB.
- **S2 — outerrace framing**: cropped to `(300, 170, 1140, 695)` (840×525) so the rocket fills the card; variants 640/840.
- **S3 — Downrange 1950 framing**: replaced gantry-heavy countdown frame with `6-climb.png` crop `(640, 95, 2080, 995)` (1400×875) showing rocket + plume clearly.
- **S4 — narrow header safety**: `@media (max-width: 400px)` tightens header gap/brand tracking; measured brand-to-nav slack at 320 px rose from ~2 px to 40 px.
- **P2 — STELLARA Retina variant**: added `stellara-1320.webp` (1320×825, 1.5× upscale of clean 880×550 HUD-free crop with gentle unsharp mask); added to srcset.
- **P3 — evidence notes**: corrected freeze-r2.md O7 note (single 301 hop verified) and mobile payload wording (DPR1 vs DPR2).

## Requirements / acceptance criteria

1. Official website for the game-development studio **Laevatain** at `laevatain.dev`; must read as a real, working, professional studio site suitable for startup credit applications; contact email `laevatain@laevatain.dev` visible.
2. Image-first and minimal copy — owner: "唔好落咁多資料，淨係俾下啲圖片啊就 OK 嘅".
3. Images must come from the studio's own original game projects in `I:\1 Games\originals`.
4. Owner requests independent review and polish to make it "更加好、更加美觀".

## Raw verification evidence at r3 freeze

- Live site HTTPS 200; `http://apex`, `http://www`, `https://www` each → single 301 to `https://laevatain.dev/`; GitHub Pages `status=built`, `https_enforced=true`, certificate approved.
- Width probes (headless Chromium, live site) 2560, 1920, 1440, 1100, 1024, 820, 768, 680, 430, 390, 360, 320 px: `scrollWidth === innerWidth` at all; 10/10 images loaded; 0 console errors; caption top/height deltas 0/0 per desktop row; single column below 681 px; wordmark text slack positive at every width (min 29 px).
- Tap-target boxes at 390×844: brand 122×44, nav link 50×44, contact email 199×44, GitHub 56×44. At 320 px: brand 122×44, nav 50×44, email 199×44, GitHub 56×44; header brand→nav gap 40 px.
- Fresh-load image payload: 390 DPR1 = 377 KB (640 px gallery variants, hero-960, solvara-960); 390 DPR2 = 682 KB; 1440 DPR1 = 729 KB; 1440 DPR2 = 1,237 KB (incl. stellara-1320).
- Nested missing URL `https://laevatain.dev/a/b/c` → HTTP 404; browser computed `background-color: rgb(7,10,16)`, `font-family: Manrope…`, link border 2 px; stylesheet `/styles.css?v=4` loaded; title "Page not found — Laevatain".
- `robots.txt`, `sitemap.xml`, new image variants, OFL files all HTTP 200.
- Visible text length: 619 characters.

## Screenshots (live site)

Before (r1): `before-*.png` (9 images)
After r2 (superseded): `after-*.png` were refreshed from live r3 — current `after-*.png` files are the r3 live captures (`after-01-hero-1440.png`, `after-02-games-1440.png`, `after-03-band-1440.png`, `after-04-contact-1440.png`, `after-full-1440.png`, `after-05-hero-390.png`, `after-06-games-390.png`, `after-07-contact-390.png`, `after-full-390.png`).
