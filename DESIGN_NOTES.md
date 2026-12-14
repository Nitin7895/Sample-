# Bonbon Lounge Tallinn: design notes (demo homepage)

## Inputs and gaps
- `assets/trw_ads_1.mp4`: 19 s, 1920x1080, 60 fps screen recording of the reference site. Watched at 1 fps and 5 fps; sharpest usable frames are in `assets/frames/`.
- `assets/trw_ads_1..4.png`: the four example sites (wooden guesthouse, two before/after redesigns, real-estate site).
- **No job-description screenshot was attached** (only the four example images). I followed the written brief instead.
- **The one-line client brief was still a placeholder** (`[PASTE THE ONE-LINE BRIEF HERE...]`). Per the instructions I rebuilt the whole homepage in a more luxurious direction than the reference.
- The reference gallery is mostly close crops of people. I used none of those. Only interiors, saunas, hot tub, bar and the street entrance are used.

## Brand read
Reference = dark wine, gold, magenta stage lighting, Estonian copy, an after-hours lounge with private saunas.
My read: a **private members' room at 4 a.m.** Quiet, warm, discreet. The reference shouts (magenta, solid red buttons, centered everything). The demo whispers: near-black ink, wine used only as soft light, gold only as hairlines and small labels.

## Grid
- Container 1240 px max, side padding 20 px (mobile) to 40 px.
- 4 columns on mobile, 12 columns from 900 px, gap 16 / 24 px.
- 8 px spacing scale (`--s-1` = 8 px). Section padding `clamp(72px, 10vw, 160px)`.
- Everything snaps to the 12 columns. Offsets are done with grid spans, not magic margins (the only deliberate exceptions are the staggered gallery tiles, which use fixed steps of 8 px multiples).

## Type scale (fluid, clamp)
| Token | Range | Use |
|---|---|---|
| `--fs-hero` | 44 to 92 px | Hero line, uppercase, 0.06em tracking |
| `--fs-h2` | 30 to 56 px | Section titles, Cormorant Garamond, mixed case |
| `--fs-h3` | 20 to 28 px | Room names, occasion names |
| `--fs-body` | 16 to 18 px, lh 1.7 | Jost 300/400 |
| `--fs-label` | 11 to 12 px, 0.2em tracking, uppercase | Gold labels |

Cormorant Garamond vs Cinzel: Cinzel is all caps and reads like a wedding invitation at body-heading sizes; Cormorant has real contrast and a calm lowercase, so long Estonian headings ("Korduma kippuvad küsimused") stay readable. Cormorant chosen. Fonts are self-hosted (latin + latin-ext only, which covers õ ä ö ü š ž), `font-display: swap`.

## Colour tokens
`--ink #0b0506`, `--wine-900 #1a0508`, `--wine-800 #2a060c`, `--wine-700 #3d0a12`, `--wine-600 #55101b`, `--gold #c8a96b`, `--gold-soft #e3cf9f`, `--cream #efe5d3`, `--cream-dim rgba(239,229,211,.68)` on ink = about 9:1, `--line rgba(200,169,107,.28)`. Wine appears only as radial light behind sections. Gold on ink for labels = about 8.6:1.

## Sections
1. Header (sticky, solid + blur after 40 px). 2. Hero. 3. Info strip + occasions I to V. 4. Meist. 5. Privaatruumid (VIP I, VIP II, alternating). 6. Reservation (3-step, working calendar). 7. Full-bleed band + Galerii (asymmetric, lightbox). 8. KKK. 9. Asukoht. 10. Footer. Mobile: sticky Helista / Broneeri bar.

## Five decisions that make it look expensive
1. **One photo grade for everything.** Mixed video frames (magenta, blue, green, orange) are pushed into the same wine/amber world with a colour-blend overlay, a dark vignette, fine grain and an inner gold hairline frame. That kills the purple and the "stock pack" look and hides compression softness.
2. **Restraint with gold.** Gold is only hairlines, 11 px spaced labels and 1 px button borders. No gold fills except the hover state and the selected calendar day.
3. **Editorial asymmetry instead of cards.** About = text left, tall photo right with a vertical hairline and a corner caption. Rooms alternate and carry a huge, nearly invisible roman numeral behind the title. The occasions are a ruled list with numerals I to V, not an icon grid.
4. **Hero does not centre anything.** The venue photo is pushed to the right and dissolves into the ink; the headline sits in the dark, left-aligned on the grid. One breathing space, one action.
5. **Small human details.** "06:00" as a quiet large numeral in About, a corner caption on key images ("Vana-Viru 14"), a scroll hint with a hairline, the logo built as spaced type with a tiny rule, and a 12 px fade-rise as the only animation.

## Decisions made without asking
- ET only (language switch skipped; a fake switch is worse than none).
- Photo placeholders are frames from the screen recording (about 200 to 900 px wide at source). They are upscaled 2 to 3x with Lanczos, graded and grained. They are fine as placeholders and must be replaced (see README).
- The reference gallery images with people and the stylised window sign with silhouettes were left out on purpose.
- Prices beyond "1 h (€100.00)" in the calendar are demo extrapolations, flagged in the code.
