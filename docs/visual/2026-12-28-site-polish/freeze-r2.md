# Independent review — frozen revision r2

- Review ID: `site-polish-2026-12-28-r2`
- Reviewer: pending dispatch (fresh read-only subagent, leaf)
- Frozen site revision: `56852e19f51974b1e1b7660f6c004ca8968027f5` (`main`, tree `6453e4f7c585c98946158c61c2f8bdab7f7a7261`); docs evidence commits follow without changing site files
- Live artifact: https://laevatain.dev/ (GitHub Pages, HTTPS enforced)

## Artifact digest (SHA-256)

```
2c8761b46f819097e4aeddbbd09dff6177c38db69be2df03dc8655623a6bfad5  index.html
240b275914b17147c16e22d0f2ac249f6a335f3f6d47a3f554803c5bf2cc3631  styles.css
41a997acafadd55ae0a360dd8cca5679f677edb331867b696349ae87b6cb75a9  main.js
0e66637ed351465ded8c0fde18707f1315cd387b9cbe45a71a93d160441fe8ee  CNAME
5607e35ff7e1f1292012365144357be6efe768a95ac6e51becb326a1f36e3411  favicon.svg
00e49f3acbe54e67817d02e12f751e591ddb59349f67ff0eafc66fafeabec30a  README.md
20c3117c06df3421e293128e1dc8db3f4293c39f6c0aa7658341b59d123c40af  robots.txt
7d9d447986082c037ac90cb02048fcc4b374fb26853ba1e588e79343ec275231  sitemap.xml
bf15eec4a668ed8deb79fe8193af47f33bb425893a1b935016313f850a9d33a8  404.html
```

Live `https://laevatain.dev/index.html` SHA-256 matched local `index.html` at freeze (`2c8761b4…`).
`assets/img/`: 30 WebP/JPG files, 2,391 KB total across all responsive variants.

## Requirements / acceptance criteria

1. Official website for the game-development studio **Laevatain** at `laevatain.dev`; must read as a real, working, professional studio site suitable for startup credit applications (Google for Startups, AWS Activate, Grok for Startups); contact email `laevatain@laevatain.dev` must be visible.
2. Image-first and minimal copy — owner: "唔好落咁多資料，淨係俾下啲圖片啊就 OK 嘅" (do not pile on data; showing images is enough).
3. Images must come from the studio's own original game projects in `I:\1 Games\originals`.
4. Owner requests an independent review and polish to make it "更加好、更加美觀" (better and more beautiful).

## Changes made since r1 (`19f2782`)

Response to independent review r1 (`CHANGES_REQUIRED`):

- **F1/F2 debug & mismatched screenshots removed.** Replaced/cropped screenshots:
  - Hero: `Downrange 1950` clean spacecraft render (`realism/mars-ship.png`) replacing HUD-heavy `5-lift-off.png`.
  - Railpolis: `v28-01-day320-overview.png` cropped to remove HUD bars (no raw JSON debug line).
  - GIGAWATT (header `grok-4.6 · thinking not exposed`), outerrace (paused banner), STELLARA (FPS/debug HUD), TerraLine (EARTHLINE mismatch), HEXARA, Fantasy Voyage collage removed from the gallery.
  - Gallery now uses clean new sources: Fantasy Voyage `171_caravel_under_sail.jpg`; STELLARA `04-cronos-ring.png` cropped to HUD-free planet; outerrace `clouds-ascent-5km.png` (HUD-free); Downrange 1950 `4-countdown.png` cropped; new **First Cosmic Velocity** clean harbour render.
- **F3 hero / F4 alt**: new clean hero composition; Solvara alt corrected to a stylised world map; all alts checked against final artwork.
- **A1/A3 gallery**: uniform 2-column 16:10 grid, 8 curated cards, captions stacked (title + genre) and aligned; equal caption heights (0 px delta per row); dropped dead hover affordances.
- **A2 OG card**: new branded 1200×630 `og.jpg` (hero art + wordmark + tagline + domain); added `og:image:alt`, Twitter title/description/image/alt.
- **A4 credibility/metadata**: hero tagline names focus (strategy, simulation, arcade); footer adds location + GitHub link; JSON-LD `Organization` (name, url, logo, email, foundingDate 2026, address HK, sameAs GitHub).
- **A5 responsive images**: srcset/sizes variants at 640/960/1400 (or source max) for all gallery cards; hero 960/1440/1920; band 960/1440/2200. `stationfront` max variant reduced from 504 KB to 262 KB. Mobile pass at DPR1 loads 640 px variants (~399 KB total images); at DPR2 it loads 960/880 px variants (~711 KB); 1440 DPR1 ~760 KB / DPR2 ~1.27 MB (per r2 review measurements).
- **O1/O4/O5/O6**: `sr-only` h2 for "More games"; OFL licence files for Bodoni Moda + Manrope; `robots.txt`, `sitemap.xml`, custom `404.html`; duplicate `.contact` rule removed; `body { overflow-x: hidden }` removed (no horizontal overflow at any tested width).
- **O3**: small text bumped (genre/footer 0.85 rem/0.84 rem); nav links min-height 44 px.
- **O7**: corrected after r2 review measurement — live `http://www`, `https://www` and `http://apex` each redirect to `https://laevatain.dev/` in a single 301 hop.

## Raw verification evidence at r2 freeze

- Live site HTTP 200 over HTTPS; `http://` → 301 `https://laevatain.dev/`; `https://www` → 301 apex; GitHub Pages `status=built`, `https_enforced=true`, certificate `approved`.
- Width probes (headless Chromium, live site) at 2560, 1920, 1440, 1100, 1024, 820, 768, 680, 430, 390, 360, 320 px: `document.scrollWidth === innerWidth` at every width; only the hero image exceeds the hero box during its scale-in animation inside `overflow:hidden`.
- 10/10 images loaded; 0 console errors; fonts loaded; hero wordmark text fits with positive slack at every width (measured via canvas measureText).
- 2-column desktop widths: caption tops and heights identical within each row (delta 0/0); single column below 681 px.
- Visible text length: 619 characters.
- All live asset URLs return HTTP 200; live `index.html` SHA-256 equals local frozen hash.

## Screenshots (live site)

Before (r1): `before-01-hero-1440.png`, `before-02-games-1440.png`, `before-03-band-1440.png`, `before-04-contact-1440.png`, `before-full-1440.png`, `before-05-hero-390.png`, `before-06-games-390.png`, `before-07-contact-390.png`, `before-full-390.png`

After (r2, from `https://laevatain.dev/`): `after-01-hero-1440.png`, `after-02-games-1440.png`, `after-03-band-1440.png`, `after-04-contact-1440.png`, `after-full-1440.png`, `after-05-hero-390.png`, `after-06-games-390.png`, `after-07-contact-390.png`, `after-full-390.png`
