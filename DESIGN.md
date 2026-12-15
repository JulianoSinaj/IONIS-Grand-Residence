# The Ionis Grand: design system and motion spec

## 1. Concept

**Every floor is a horizon.** When you stand at height *h*, the sea horizon sits exactly at your eye level. So the gold slice a visitor drags up the tower *is* the horizon: the sea rises with it, and the sky is what is left above.

That one idea drives the page.

- Chapter 2 says it in words.
- Chapter 3 lets you operate it. Below the slice the tower is **built** (photographed façade, sea behind it). Above the slice it is still **drawn** (hairline elevation, night sky behind it). Drag up and the building completes itself.
- The slice then opens into that floor's blueprint. One element, one continuous move: the line on the building becomes the plan.

Boldness is spent on the tower. The other chapters stay quiet around it.

### Audience and job
International buyers and design-literate investors, often on a phone. The page has one job: make them want the private dossier for one specific residence.

### Voice
Plain, exact, unhurried. Physical nouns (walnut, brass, travertine), real numbers with units, no virtue words about ourselves. Buttons are a verb and an object.

## 2. Anti-slop baseline (what this build refuses)

| Refused | Instead |
| --- | --- |
| Tracked eyebrow above every heading | Headings stand alone |
| Mono type as decoration | Mono only for telemetry: altitude, bearing, level, area, dimensions |
| Pulsing "live" dots | Static availability marks with shape + text; labelled illustrative |
| Perpetual marquee | Strip moves only while the page is being scrolled |
| Approximated logo | Monogram traced from the real mark (film, 0:01): four open G arcs, exact 90° pinwheel |
| Invented proof, awards, quotes | None on the page |
| Success messages that lie | The request form confirms only after a real delivery |
| Glass everywhere | Glass only where something moves behind it: HUD over the horizon, light dial over the photographs, sheets |

## 3. Color

Sampled from the building's own materials, then tuned for contrast. All tokens are `oklch` in `styles/tokens.css`: primitive → semantic → component.

| Primitive | Value | Source |
| --- | --- | --- |
| `stone-50…300` | `0.972 0.009 70` → `0.82 0.034 63` | travertine plinth, `entrance.webp` |
| `walnut-500…900` | `0.455 0.042 47` → `0.235 0.028 45` | lobby wall, `lobby.webp` |
| `brass-600` | `0.50 0.094 68` | shaded side of the brass plate |
| `champagne-200…400` | `0.905 0.046 84` → `0.775 0.098 76` | lit side of the brass plate |
| `obsidian-700…950` | `0.275 0.05 258` → `0.128 0.026 262` | zenith of the sky, `promenade-night.webp` |
| `sea-600/700` | `0.33 0.062 244` / `0.255 0.05 247` | harbour water, `pool-night.webp` |
| `ivory`, `-muted`, `-faint` | `0.955 0.012 75`, `0.775 0.018 75`, `0.715 0.02 245` | type on obsidian, three strengths |
| `plan-*` | paper, slab, wall, line, fine, glass, sea, pool, lamp | the blueprint's inks, used nowhere else |

Dominant: travertine and obsidian, alternating. One sharp accent: champagne on dark, brass on light. Never pure black or white.

Tested contrast (WCAG 2): ink on travertine 13.9, muted on travertine 6.1, brass on travertine 5.1, ivory on obsidian 16.9, muted ivory on obsidian 9.5, muted ivory on sea 7.7, champagne on obsidian 11.9, obsidian on champagne 12.5.

Text over film and photographs is measured against the painted pixels behind it, not a token. Transparent tints use `color-mix(in oklab, …)`: relative `oklch(from …)` loses the hue of near-neutral colors in Chrome.

Rhythm: film → **travertine** → **obsidian** deck → **travertine ⇄ obsidian** (visitor decides) → **obsidian** curtain.

## 4. Type

| Role | Face | Use |
| --- | --- | --- |
| Display | Cormorant Garamond, 300–500, roman + italic | Headlines, level numeral, residence codes |
| Text / UI | Plus Jakarta Sans, 400–600 | Body, buttons, labels |
| Telemetry | JetBrains Mono, 400–500, tabular | Altitude, bearing, area, dimensions, coordinates |

Fluid scale with `clamp()`: `hero` 3.45→10.75rem (18.4vw on a phone), `display` 2.95→8rem, `title` 2.15→3.9rem, `lead` 1.125→1.375rem, `body` 1rem, `label` 0.8125rem, `data` 0.75rem. Display leading 0.88–0.95, tracking −0.02em. Lining numerals on the display face. `text-wrap: balance` on headings. The hero's second line is indented 0.74em so the tail of the *p* clears the *h* below it.

## 5. Space, shape, depth

- Gutter `clamp(1.25rem, 3.2vw, 3.5rem)`. Section spacing varies by chapter; no shared vertical rhythm.
- Radius by role: panels 3px (cut stone), pills full, phone sheet 28px top corners. Hairlines 1px.
- Layers: canvas 0 · watermark 1 · media 2 · copy 3 · stage 10 · nav 40 · sheet 60 · veil 80 · cursor 90 · grain 95.
- Grain: one fixed 2–3% alpha noise tile, no blend mode (cheap to scroll).

## 6. Layout

```
1  HERO          2  STORY                    3A ELEVATION
┌────────────┐   ┌──────────────────────┐   ┌────────────────────────────┐
│ ◎ IONIS  ⬭ │   │ ████████  Every floor│   │ Choose    28┆drawn┆ ┌─────┐ │
│            │   │ ████████  is a       │   │ altitude  25┆     ┆ │  22 │ │
│   (film)   │   │ ██lobby█  horizon    │   │ ━━━━━━━━━22●██████━━│74.8m│ │
│            │   │ ██████┌──────┐  text │   │           15│█built█ │ HUD │ │
│ Sculpted by│   │ ██████│entry │       │   │ zones     05│███████ │enter│ │
│ Light & Sea│   │       └──────┘       │   │ zones     01│████████└─────┘ │
└────────────┘   └──────────────────────┘   └────────────────────────────┘
3B FLOORPLATE                 4  DAY ⇄ NIGHT            5  CURTAIN
┌──────────────────────────┐  ┌──────────┬─────────┐   ┌──────────────┐
│←     ┌──┬──┬──┬──┐ ┌────┐│  │ pool ████│ heading │   │  THE IONIS   │
│ 22   │A │B │C │D │ │ 22A││  │ █████████├─────────┤   │    GRAND     │
│ up   └╮╭┴╮╭┴╮╭┴╮╭┘ │    ││  │ ███████( dial )████│   │  ──────────  │
│ down  A  B  C  D   └────┘│  │ █████████│promenade│   │   ⬭ access   │
│      [A][B][C][D] [+ − ⛶]│  └──────────┤ ████████│   │              │
└──────────────────────────┘             └─────────┘   └──────────────┘
```

- **Deck, stage A.** The rail is the tower's own left edge. Zones are stacked bottom left. The level numeral lives in the HUD, next to the button it leads to. This layout starts at 72rem; below it the phone layout holds, with more air.
- **Deck, stage B.** The sheet is nearly full-bleed. Readings left, compass rose top right, dossier right, residence pills and zoom bottom center.
- **Day ⇄ night.** A diptych split at 54%, the promenade hung 30% lower. Every night layer is clipped by one shared circle centered on the dial, so the dark visibly comes out of the thing you touched.
- **Nav.** Hides going down, returns going up. On light chapters it carries a blurred travertine ground so it never sits raw on a photograph. The coordinate tag also shows the time in Vlora.

Alignment: copy is left-aligned on the gutter; the curtain is the only centered composition.

**Phone (390):** recomposed, not shrunk. Deck fits `100svh`: title + zone pills, tower, HUD bar, altimeter scrubber, CTA, with every control in the lower third. The blueprint uses the tall canvas for the view cone, and choosing a residence flies the camera to it. The dossier is a bottom sheet. Floor up/down sits in the HUD bar. Day/night is a full-height swipe track. Checked down to 320px and with the browser's text size doubled.

## 7. The deck

### Numbers that are computed, not typed
- Altitude = level × 3.4 m (Level 22 = 74.8 m).
- Horizon distance = 3.57 × √altitude km (Level 22 = 30.9 km).
- Interior and terrace areas are measured from the drawn plan geometry.

### Zones
| Levels | Zone | Massing in the elevation |
| --- | --- | --- |
| 01–02 | Grand Lobby & Podium | Bronze podium, pool terrace on its roof |
| 03–08 | The Ionis Hotel Suites | Stone wing + tower |
| 09–26 | Private Branded Residences | White tower |
| 27–28 | Sky Penthouse Collection | Crown |

### Elevation asset
No frontal picture of the building exists, and `pool-day.webp` shows about eight storeys in perspective. `scripts/build-elevation.mjs` flattens that façade storey by storey and stacks it to 28, lit (`tower-lit.webp`) and at dusk (`tower-dusk.webp`). The linework, gold slice, rail ticks and hit areas share its coordinate system, so alignment holds at every size.

### Plates
Four drawings in `lib/plan/`: residences, hotel, penthouse, podium. Interior / terrace in m², measured from the geometry:

| Plate | A | B | C | D |
| --- | --- | --- | --- | --- |
| Hotel 03–08 | 103 / 47 | 81 / 20 | 81 / 20 | 103 / 47 |
| Residences 09–26 | 179 / 53 | 81 / 22 | 81 / 23 | 179 / 54 |
| Penthouses 27–28 | 205 / 125 | 205 / 125 | none | none |

The podium has no residences and says so.

### Controls (every drag has a tap and a key equivalent)
Rail slider (drag, click, arrows, PageUp/Down, Home/End), tower (hover to preview, click to set), zone pills, floor steppers, phone scrubber (native scroll-snap). Blueprint: buttons, pinch, drag when zoomed, `+` `−` `0` and arrows when focused.

### Residence states (never color alone)
| State | Mark | Plan fill |
| --- | --- | --- |
| Available | ring with center dot | faint champagne |
| Reserved | half disc | diagonal hatch |
| Sold | crossed ring | dimmed, cross hatch |

## 8. Motion spec

### Tokens (`lib/motion.ts`)
| Name | Curve | Job |
| --- | --- | --- |
| `architecturalReveal` | `0.16, 1, 0.3, 1` | Entrances, line reveals, image masks |
| `curtainLift` | `0.77, 0, 0.175, 1` | On-screen moves: the veil |
| `duskfall` | `0.45, 0.02, 0.3, 1` | Day ⇄ night. A circle's area grows with the square of its radius, so it needs a softer middle |
| `silkExit` | `0.32, 0.72, 0, 1` | Sheets, panels, exits |
| `touch` | `0.23, 1, 0.32, 1` | Hover and press feedback |

| Spring | Values | Job |
| --- | --- | --- |
| `glide` | 170 / 26 / 0.9 | Gold slice, sea, numerals. Critically damped: an instrument does not bounce |
| `step` | 420 / 42 / 0.9 | Keyboard steps, settling sooner than pointer moves |
| `catch` | 900 / 60 / 0.9 | Closing the gap to a pointer that has just grabbed the slice |
| `morph` | 78 / 18 | Slice → blueprint. The one move allowed to take its time |
| `fold` | 150 / 25 | Blueprint → slice. Leaving is quicker than arriving |
| `camera` | 170 / 26 | Blueprint pan and zoom |
| `tactile` | 420 / 32 | Pills, knobs, magnetic buttons |

Durations: press 140ms, hover 220ms, panel 420ms, reveal 900–1200ms, light change 900ms. Exits run at about 70% of their entrance. Scroll-scrubbed tweens use no ease of their own because the visitor's scroll is the curve (`scrub: 0.8`).

### Opening (about 2.2s, once)
Drawing is CSS, so it starts with the first paint. Scripts only part the curtain, and the time they take to arrive is taken off the wait, not added to it.

| Element | Role | Starts | Motion |
| --- | --- | --- | --- |
| Monogram arcs, then counters | Lead | 0ms | Stroke draws |
| Gold light-line | Lead | 250ms | Rises both ways from the mark |
| Curtain halves | Lead | 1180ms | `clip-path` opens from the line, 1050ms |
| Mark | Support | 1180ms | Fades, 200ms |
| Gold line | Support | 1260ms | Settles into the hero's scroll beam |
| Film | Support | 1180ms | Scale 1.12 → 1, 1600ms |
| Headline lines | Lead | 1480ms, +120 | Masked rise, 1150ms |
| Support line | Decoration | 1930ms | Fade |

Scroll unlocks 0.42s into the parting. The headline is already painted under the closed curtain, so the page's largest text does not wait for scripts. If they come later than 5.5s, CSS has cleared the veil and nothing replays.

### Scroll beats
| Beat | Motion |
| --- | --- |
| Hero leaves | Film scales to 1.08 and sinks 12%, headline rises faster |
| Watermark | `IONIS` glides right to left |
| Lobby | `clip-path` opens upward, image settles 1.12 → 1 |
| Entrance frame | Travels faster than the lobby (foreground) |
| Manifesto | Masked lines, 110ms apart |
| Strip | Moves with scroll velocity, rests when the page rests |
| Deck enters | Slice ascends 01 → 22 once. Touching any control takes over immediately |
| Curtain | Wordmark rises out from under the previous chapter |

### Deck
| Event | Lead | Support | Static |
| --- | --- | --- | --- |
| Change level | Slice (`glide`) | Sea, built/drawn edge, lit windows, numerals: same motion value, so they cannot drift apart | HUD layout |
| Enter floorplate | Slice opens into the sheet: one progress value clips the drawing and carries its four hairlines, so the frame stays 1px at every size | Tower falls away 300ms; cone opens last | Controls fade in place |
| Change floor in plan | New level's labels and states, in the direction of travel | Horizon figure | The plate, if the typology is the same |
| Select residence | Perimeter lights, cone swings (`camera`) | Compass needle, pill indicator (`layoutId`) | Other units dim |
| Dossier | Panel 420ms; leaves the way it came | None: contents arrive with the panel | |

### What does not move
Body copy, HUD rows, menu-like lists, form fields. Keyboard steps on the rail settle faster than drags.

### Interruption
One motion value per physical quantity. Every spring retargets from its current position and speed. Drag is 1:1; physics starts on release. Quick repeated steps count from where the slice is heading, not from where it is. A second tap on the dial turns the light back from its current edge. Escape closes exactly one layer at a time. A residence lights only for a mouse that moved, not for a sheet that slid under a resting one.

### Reduced motion
No Lenis, no film, no scrub, no veil. Level changes apply at once, day/night cross-fades in 200ms. Everything stays reachable.

## 9. Media

- Originals in `public/images` and `public/video` are never edited.
- No cropped copies. `.crop` and `.plate` in CSS window the originals so the neighbouring tower's hotel sign, garbled background lettering and the studio watermark stay out of frame. The studio is credited in the closing line.
- The films play their clean stretches only: desktop 0–7.8s, phone 35.3–47.6s. The last frame is held on a canvas and dissolves back to the start, so there is no hard loop cut.
- The phone film arrives letterboxed (720×960 picture inside 720×1280). It is reframed so the bands never show.
- `next/image` everywhere, AVIF/WebP, `preload` only on the hero poster. Night photographs load as their chapter nears, so the light never turns onto an empty frame.
- `app/icon.svg` is the monogram. `npm run icons` draws the favicon, the Apple icon and the manifest icons from it. `app/opengraph-image.jpg` is the tower at night under its gold line.

## 10. Accessibility and performance floor

WCAG 2.2 AA. Landmarks (`header`, `nav`, `main`, `footer`, named sections) and one `h1`. 2px visible focus. Touch targets ≥ 44px. Rail exposes `role="slider"` with a spoken value ("Level 22, 74.8 meters, Sky Residences"). Film has a pause control. `100svh` / `100dvh`, no horizontal overflow, LCP < 2.5s, CLS ≈ 0, animation limited to `transform`, `opacity`, `filter`, `clip-path`.

## 11. Honesty rules

Layouts, areas and availability are sample data and are labelled illustrative in the deck, the dossier and the closing line. The request form posts to `/api/request`, which reports success only when a delivery webhook is configured and accepts the request.

## 12. Search, previews and AI crawlers

**One file.** `src/lib/site-config.ts` holds the address, names, place, contacts and languages. Metadata, JSON-LD, `robots.txt`, `sitemap.xml`, `llms.txt` and the manifest read from it. Empty fields are left out of the output. The address is read while building, so a change needs a redeploy.

**New pages.** Add the path to `routes` for the sitemap and export a `title` and `description` from the page. Canonical link, title suffix and link preview follow from the root layout. A page that sets its own `openGraph` replaces the whole object, so spread the shared fields.

**New languages.** Add them to `locales`. Albanian is `sq` in hreflang, also when its address is `/al`.

**The page is its text.**
- Everything is in the server's HTML. Hidden starting states depend on the `.js` class, so nothing is hidden where scripts do not run.
- A heading broken with `<br>` keeps a real space before the break. It never shows, but without it the words join wherever the text is read by a machine.
- What repeats for effect (strip copies, odometer digits) is painted from `data-*` attributes by CSS, so it is not written into the page.
- The `h1` opens with the brand, for screen readers: "The Ionis Grand: Sculpted by Light & Sea".

**What we do not claim.**
- The structured data says `Residence`, not `Hotel` or `LocalBusiness`: those describe a business that is open, with an address and a phone.
- The tower stage carries `data-nosnippet`, because its availability is sample data and must not be quoted in search results.
- The source photographs are not listed in the sitemap or the structured data: uncropped, they show the studio's watermark and a neighbouring hotel's sign.
