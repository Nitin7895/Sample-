# Bonbon Lounge Tallinn: demo homepage

Plain HTML / CSS / vanilla JS. No build step. Open `demo/index.html` or serve the `demo/` folder (`python3 -m http.server -d demo`).

```
demo/index.html  demo/css/{styles,fonts}.css  demo/js/main.js  demo/img/  demo/fonts/  demo/favicon.svg
assets/   source video, the 4 example images, extracted frames, make_images.py, QA scripts
screenshots/   Playwright QA captures (390 / 768 / 1440, menu, calendar, validation, lightbox, FAQ)
DESIGN_NOTES.md
```

## Placeholder images (all must be replaced with the client's originals)
All come from frames of `assets/trw_ads_1.mp4`. Files are saved at their **true native pixel size** (no pre-upscaling) and no image is displayed larger than 1.6x its native width (checked at 390, 768, 1024, 1440 and 1920 with `assets/qa_images.py`). Sharpest frame per crop is picked by Laplacian variance (`assets/make_images.py`).

| File | Native px | Used in | Quality |
|---|---|---|---|
| hero.webp | 910x870 | Hero | OK |
| band.webp | 910x390 | Full-bleed band (capped at 1456 px wide) | OK |
| about.webp | 820x958 | Meist only | OK |
| curtain.webp | 320x310 | Gallery | Small, shown at about 1.1x |
| mirrors.webp, ball.webp, mirror2.webp, seat.webp | 910x400, 400x300, 440x410, 540x270 | Gallery only | OK |
| facade.webp | 439x246 | Gallery (small tile, darker overlay) | Medium, replace |
| vip1-main.webp, vip1-bar.webp | 176x173 | VIP I, two 4:3 crops, max 211 px wide (1.2x) | **Low, replace** |
| vip2-sauna.webp | 322x142 | VIP II main (capped at its native 322 px width) | **Low, replace** |
| vip2-tub.webp, vip2-tv.webp | 197x142, 197x139 | VIP II thumbnails | **Low, replace** |
| vip2-red.webp | 322x139 | VIP II thumbnail | **Low, replace** |

Room photos and gallery photos are different images (no repeats). VIP I uses the bar and domed ceiling frames, which match the room but are only 176 px wide, so they are shown as two small 4:3 crops instead of a large block. Several images are different crops of the same lounge scene, because that is the only sharp footage. The client's real photos fix this.

## `<!-- NEEDS CLIENT CHECK -->` items (index.html)
Section intro lines (Üritused, Privaatruumid, Tee reserveering, Galerii, KKK), the third paragraph in Meist, the payment note in step 3, the duration prices (only "1 h (€100.00)" is from the video; 2 to 4 h are demo values), and all five FAQ answers (visitors, own alcohol, photo/video, cancelling, belongings). Also: capacity numbers (30 / 8) are from the video; the 18+ consent checkbox is my addition; privacy/terms/social links are `#` placeholders.

## Notes
- Reservation is a front-end mock: validation, summary, confirmation state, nothing is sent.
- Map is a Google embed with a CSS filter to darken it. It could not be loaded in the build sandbox, so check it on a phone.
- `robots noindex` is set because this is a demo. Remove for launch.
- No ET/EN switch (Estonian only).
