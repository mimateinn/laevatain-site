# Laevatain — laevatain.dev

Static, image-first site for Laevatain, an independent game studio in Hong Kong.

## Structure

- `index.html`, `styles.css`, `main.js` — the site (no build step)
- `404.html`, `robots.txt`, `sitemap.xml` — static extras
- `assets/img/` — responsive WebP screenshots + branded `og.jpg`
- `assets/fonts/` — self-hosted Bodoni Moda + Manrope (Latin subsets) and their OFL licences
- `CNAME` — GitHub Pages custom domain (`laevatain.dev`)
- `docs/visual/2026-12-28-site-polish/` — independent review evidence, before/after screenshots

## Image sources

All screenshots are taken from the studio's own original game projects in
`I:\1 Games\originals`, converted to WebP (variants: 640 / 960 / 1400+ px).
Where noted, HUD-only borders were cropped away; no other edits.

| Site image | Source (relative to `I:\1 Games\originals`) | Edit |
| --- | --- | --- |
| `hero-*.webp` | `2026-12_downrange-1950/05 Notes/cloud-shared-files/pictures/realism/mars-ship.png` | resize only |
| `railpolis-*.webp` | `2026-09_railpolis/05 Notes/screenshots/v28/v28-01-day320-overview.png` | crop `(80, 104, 1235, 826)` to remove HUD bars |
| `medalpunk-*.webp` | `2026-11_medalpunk/03 Src/out/review/v8-roulette.png` | resize only |
| `fantasy-voyage-*.webp` | `2026-12_fantasy-voyage-chronicle/05 Notes/progress/take-02/news-15/171_caravel_under_sail.jpg` | resize only |
| `stationfront-*.webp` | `2026-12_stationfront/05 Notes/screenshots/m3_4/02_shinjuku_glass_3d_interiors_beacons_night.png` | crop `(0, 32, 1440, 814)` to remove HUD bars; shadows lifted (brightness ×1.30, contrast ×1.12, saturation ×1.15) |
| `solvara-*.webp` | `2026-08_solvara/03 Src/docs/evidence/beauty-earth-d4.png` | resize only |
| `downrange-*.webp` | `2026-12_downrange-1950/05 Notes/pc-check-2026-12-28/6-climb.png` | crop `(640, 95, 2080, 995)` to remove HUD |
| `first-cosmic-*.webp` | `2026-12_1950-space-race/05 Notes/antigravity-handover/renders/traffic_live_1_harbour_rail_motion.png` | resize only |
| `stellara-*.webp` | `2026-09_stellara/05 Notes/gate-011/smoke/04-cronos-ring.png` | crop `(240, 120, 1120, 670)` to remove HUD; 880×550 base plus 1320×825 upscaled variant with gentle sharpening |
| `outerrace-*.webp` | `2026-10_outerrace/05 Notes/night-20261011/round-00/falcon9-1280x720/clouds-ascent-5km.png` | crop `(300, 170, 1140, 695)` to focus on the rocket |
| `og.jpg` | `hero` image + Laevatain wordmark rendered at 1200×630 | branded share card |
