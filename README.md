# Bonbon Lounge Tallinn: demo homepage

Plain HTML / CSS / vanilla JS. No build step. Open `demo/index.html` or serve the `demo/` folder (`python3 -m http.server -d demo`).

```
demo/index.html  demo/css/{styles,fonts}.css  demo/js/main.js  demo/img/  demo/fonts/  demo/favicon.svg
assets/   source video, the 4 example images, extracted frames, make_images.py, QA scripts
screenshots/   Playwright QA captures (390 / 768 / 1440, menu, calendar, validation, lightbox, FAQ)
DESIGN_NOTES.md
```

## Placeholder images (all must be replaced with the client's originals)
All come from frames of `assets/trw_ads_1.mp4` (low-res screen recording, upscaled 2 to 3x, graded in CSS). Recreate with `python3 assets/make_images.py`.

| File | Used in | Source |
|---|---|---|
| hero.webp | Hero | Lounge interior frame |
| lounge.webp | VIP I main, gallery | Crop of the same lounge frame |
| band.webp | Full-bleed band | Crop of the same lounge frame |
| about.webp | Meist | Woman in black dress, hero-style portrait from the video |
| vip1-main.webp, vip1-bar.webp | VIP I strip, gallery | Thumbnails (about 200 px at source) |
| vip2-sauna.webp, vip2-tub.webp, vip2-red.webp, vip2-tv.webp, vip2-bench.webp | VIP II, gallery | Tiles of the VIP II collage |
| facade.webp | Gallery | Entrance frame from the reference gallery |

The VIP I and gallery thumbnails are visibly soft at large sizes. Real photos will fix that. VIP I shows lounge frames because no clean VIP I photo exists in the video.

## `<!-- NEEDS CLIENT CHECK -->` items (index.html)
Section intro lines (Üritused, Privaatruumid, Tee reserveering, Galerii, KKK), the third paragraph in Meist, the payment note in step 3, the duration prices (only "1 h (€100.00)" is from the video; 2 to 4 h are demo values), and all five FAQ answers (visitors, own alcohol, photo/video, cancelling, belongings). Also: capacity numbers (30 / 8) are from the video; the 18+ consent checkbox is my addition; privacy/terms/social links are `#` placeholders.

## Notes
- Reservation is a front-end mock: validation, summary, confirmation state, nothing is sent.
- Map is a Google embed with a CSS filter to darken it. It could not be loaded in the build sandbox, so check it on a phone.
- `robots noindex` is set because this is a demo. Remove for launch.
- No ET/EN switch (Estonian only).
