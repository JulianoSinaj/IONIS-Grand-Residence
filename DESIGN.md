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
| Glass everywhere | Glass only where something moves behind it: HUD over the horizon, light switch over the photographs, sheets |

## 3. Color

Sampled from the building's own materials, then tuned for contrast. All tokens are `oklch` in `styles/tokens.css`: primitive → semantic → component.

| Primitive | Value | Source |
| --- | --- | --- |
| `frost-50…300` | `0.993 0.001 250` → `0.915 0.004 250` | cold white of the terraces in north light (replaced travertine, 2026-12-18) |
| `walnut-500…900` | `0.455 0.042 47` → `0.235 0.028 45` | lobby wall, `lobby.webp` |
| `brass-600` | `0.50 0.094 68` | shaded side of the brass plate |
| `champagne-200…400` | `0.905 0.046 84` → `0.775 0.098 76` | lit side of the brass plate |
| `obsidian-700…950` | `0.275 0.05 258` → `0.128 0.026 262` | zenith of the sky, `promenade-night.webp` |
| `navy-700/900` | `0.305 0.08 257` / `0.245 0.07 257` | marine navy, the bay an hour after sunset: ground of the home page's residences chapter (2026-12-18) |
| `sea-600/700` | `0.33 0.062 244` / `0.255 0.05 247` | harbour water, `pool-night.webp` |
| `ivory`, `-muted`, `-faint` | `0.955 0.012 75`, `0.775 0.018 75`, `0.715 0.02 245` | type on obsidian, three strengths |
| `plan-*` | paper, slab, wall, line, fine, glass, sea, pool, lamp | the blueprint's inks, used nowhere else |

Dominant: cold white and obsidian, alternating. Ink on white is obsidian, not walnut. One sharp accent: champagne on dark, brass on light. Never pure black or white.

Tested contrast (WCAG 2), measured on frost-200, the darkest white: ink 17.3, muted 6.7, brass 5.5; ivory on navy-900 14.3, muted ivory on navy-900 8.0, champagne on navy-900 10.1, ivory on obsidian 16.9, muted ivory on obsidian 9.5, muted ivory on sea 7.7, champagne on obsidian 11.9, obsidian on champagne 12.5.

Text over film and photographs is measured against the painted pixels behind it, not a token. Transparent tints use `color-mix(in oklab, …)`: relative `oklch(from …)` loses the hue of near-neutral colors in Chrome.

Rhythm: film → **travertine** → **obsidian** deck → **travertine ⇄ obsidian** (visitor decides) → **travertine** pointer to `/faq` → **obsidian** curtain. `/faq`: **travertine** questions → **obsidian** curtain.

Home rhythm (2026-12-22): film → **cold white** story → **navy** residences → **cold white** amenities → dusk picture (`Vista`) → shore, day ⇄ night → **cold white** questions → curtain. First what is for sale, then where it stands. The last two chapters (questions, curtain) are still open: the client wants to look at them again. (The home contact chapter and its wave were removed 2026-12-22; contact lives on `/contact`.) The navy is a lighter step of the opening veil's night, so the blue reads as blue. Seams are never flat: the residences chapter rises into the story as a page-wide arch with the tower standing across it. The story and the residences teaser are exactly as tall as their pictures, which bleed to the page edge on desktop, as in the galleries. Pictures change sides down the page: story left, residences right, amenities left (`side` on `Gallery`).

## 4. Type

| Role | Face | Use |
| --- | --- | --- |
| Display | Cormorant Garamond, 300–500, roman + italic. Kept thin on purpose: Source Serif 4 was tried and dropped as too heavy (2026-12-18) | Headlines, level numeral, residence codes |
| Text / UI | Montserrat, 400–600 | Body, buttons, labels |
| Telemetry | Montserrat, tabular numerals | Altitude, bearing, area, dimensions, coordinates |
| Figures | Montserrat everywhere (digits, %, °), via a ranged face at 90% ahead of the serif in `app/layout.tsx` | Every number, including those inside serif headings |

Fluid scale with `clamp()`: `hero` 3.45→10.75rem (18.4vw on a phone), `display` 2.95→8rem, `title` 2.15→3.9rem, `lead` 0.9375→1.0625rem, `body` 0.875rem, `label` and `data` 0.75rem (descriptions and info kept small on purpose, 2026-12-21; form inputs stay at 16px or more). Display leading 0.88–0.95, tracking −0.02em. Lining numerals on the display face. `text-wrap: balance` on headings. The hero's second line is indented 0.74em so the tail of the *p* clears the *h* below it.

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
- **Day ⇄ night.** (Redrawn 2026-12-18.) Editorial head: eyebrow and heading left, copy and switch right. Below, the pool plate (8 columns) and the promenade plate (4 columns) stand close together, the promenade a step lower (client, 2026-12-22); each has a hairline caption with an italic index (01, 02). The switch is a small sky on a rail: an orb that turns from sun to moon while the sky deepens and its stars come out, riding the same value as the change. Night closes over the whole chapter in nine horizontal louvres, top to bottom, each a beat behind the last (1.7s, `duskfall`), with the night photograph settling from 106% scale. Text on both grounds (`[data-ink]`) turns only once its louvre reaches it. A glass clock on the pool plate counts 12:00 → 00:00 with the louvres. Reduced motion: a plain crossfade. The circle from the pill was dropped (disliked).
- **Questions pointer (home).** One travertine band before the curtain: "More questions *about the tower?*" left, one line and a solid "Read the answers" pill to `/faq` right; stacked on phones.
- **Questions page (`/faq`).** Its own route, so the home page stays about the tower. Title is the page's h1; the curtain closes it as on home. The nav re-reads chapters on every route change and ignores pages Next keeps hidden in the DOM; on `/faq` the mark leads home and Explore Tower to `/#tower`.
- **Questions.** About one screen tall. Three topics (The building, Residences, Buying) in a segmented control whose fill slides by `layoutId` (`tactile`); only the active topic's two or three questions show, the first one open. Desktop: title, topics and a "Not answered here?" link to the access form on the left (5fr), questions on the right (7fr) with a fixed minimum height so switching topics never moves the page. Phone: stacked in that order. Base UI Tabs + Accordion. The answer panel animates `height` from `--accordion-panel-height` (420ms, `silkExit`): a deliberate exception to the transform/opacity rule, requested by the client. Reduced motion: instant. Every number is read from `lib/building.ts`; prices, dates and legal terms are not stated.
- **Nav.** Lists pages only (Residences, Contact, Questions), never chapters of the home page; the mark leads home. Hides going down, returns going up. On light chapters it carries a blurred travertine ground so it never sits raw on a photograph. The coordinate tag also shows the time in Vlora.

Alignment: copy is left-aligned on the gutter; the curtain is the only centered composition.

**Phone (390):** recomposed, not shrunk. Deck fits `100svh`: title + zone pills, tower, HUD bar, altimeter scrubber, CTA, with every control in the lower third. The blueprint uses the tall canvas for the view cone, and choosing a residence flies the camera to it. The dossier is a bottom sheet. Floor up/down sits in the HUD bar. Day/night is a full-height swipe track. Checked down to 320px and with the browser's text size doubled.

## 7. The deck

The deck lives on its own page, `/residences` (intro screen, deck, curtain). The home page keeps only a pointer to it: `ResidencesTeaser`, the lit facade beside "Choose a floor, then the view." and one button. The bar has no Home button on any page (removed 2026-12-22): the wordmark leads home.

The intro (2026-12-22; the list of zones repeated the deck) says "The home you want, we have it." (client wording, 2026-12-22) over three sizes of home: area, name, levels. Areas are measured from `lib/plan/`. Choosing one sends the tower to a floor that has it (`visitLevel` in `lib/deck.ts`). Floor plans were tried here and dropped as too busy (client): keep it to words and figures.

### Numbers that are computed, not typed
- Altitude = level × 3.4 m (Level 22 = 74.8 m).
- Horizon distance = 3.57 × √altitude km (Level 22 = 30.9 km).
- Interior and terrace areas are measured from the drawn plan geometry.

### Zones
| Levels | Zone | Massing in the elevation |
| --- | --- | --- |
| 01–02 | Grand Lobby & Podium | Double-height glass lobby |
| 03–08 | The Ionis Hotel Suites | Curved balcony storeys |
| 09–26 | Private Branded Residences | Curved balcony storeys |
| 27–28 | Sky Penthouse Collection | Glazed penthouse under the wave-shaped crown |

### Elevation asset
Source: `public/images/elevation/tower-facade.png`, a frontal night render. Its balcony slabs repeat on a 58.4 px pitch; the lobby is levels 01–02 and the crown is level 28. `scripts/build-elevation.mjs` (`npm run media`) measures that pitch, keys out the background and places the tower at 60 units per floor in a 732 × 1800 frame, in three lightings: `facade-dim.webp` (lights off, above the slice), `facade-night.webp` (as rendered, the floors reached) and `facade-lit.webp` (every room lit, the floor at the slice). The gold slice, rail ticks, zone extents and hit areas share that coordinate system, so alignment holds at every size.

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
One motion value per physical quantity. Every spring retargets from its current position and speed. Drag is 1:1; physics starts on release. Quick repeated steps count from where the slice is heading, not from where it is. A second tap on the light switch turns the light back from its current edge. Escape closes exactly one layer at a time. A residence lights only for a mouse that moved, not for a sheet that slid under a resting one.

### Reduced motion
No Lenis, no film, no scrub, no veil. Level changes apply at once, day/night cross-fades in 200ms. Everything stays reachable.

## 9. Media

- Originals in `public/images` and `public/video` are never edited.
- No cropped copies. `.crop` and `.plate` in CSS window the originals so the neighbouring tower's hotel sign, garbled background lettering and the studio watermark stay out of frame. The studio is credited in the closing line.
- The films play their clean stretches only: desktop 0–7.8s, phone 35.3–47.6s. The last frame is held on a canvas and dissolves back to the start, so there is no hard loop cut.
- The phone film arrives letterboxed (720×960 picture inside 720×1280). It is reframed so the bands never show.
- `next/image` everywhere, AVIF/WebP, `preload` only on the hero poster. Night photographs load as their chapter nears, so the light never turns onto an empty frame.
- `app/icon.svg` is the monogram. `npm run icons` draws the favicon, the Apple icon and the manifest icons from it. `app/opengraph-image.jpg` is the tower at night under its gold line.

### Landing pages share the home opening

Every page opens with `<Hero />` (`components/sections/hero.tsx`) as the first child of `main`. No page invents its own opening.

- **Pass:** `id` (`<page>-top`), `eyebrow`, `title` (an `em` for the italic half) and `photo` (`src`, `alt`, optional `position`). The `h1` lives in the hero and nowhere else on the page; the chapters below use an `h2` or an `aria-label`.
- **Same type and light:** the hero's title weight, size, centring and dusk wash are not overridden per page. One exception: `/residences` drops the title low and deepens the dusk under it, because its picture is white.
- **Chapters slide up:** everything after the hero is a sibling, so `.hero ~ *` lifts it over the sticky picture. Each chapter sets its own `data-tone`.
- **Film on the home page only (client, 2026-12-22):** a hero given a `photo` never mounts or downloads the film. One photograph per page, chosen for what the page is about.
- **Photographs today:** `/residences` facade-day (white bands and windows, homes seen from outside; its title sits low so the white stays bright), `/faq` vlora-night (where it stands), `/contact` arrival (a guest at the door). Sources are portrait: set `position` so the subject survives the desktop crop and the title stays clear of faces.

### What comes with a home (2026-12-22)
`Inclusions` follows the deck on `/residences`, before the interiors (client, 2026-12-22): dark deck, light list, dark gallery, light curtain. Ten items in two even columns (one on phones), each small mark beside one sentence, no item titles, no rules (client, 2026-12-22: the first two-column list, but smaller and tidier; five to a row was tried and rejected). Marks are drawn for the project in `components/ui/inclusion-mark.tsx`: hairline elevations, with one brass detail each. No stock icons. They are uncovered from the ground up, once (`architecturalReveal`); reduced motion shows them at once. Copy lives in `lib/inclusions.ts` and lists only what the renders, the FAQ or the client confirm.

### Renders (2026-12-21)
The studio's renders arrive in `renderat/` (not committed). Web copies live in `public/images/renders/`, upscaled 2× (lanczos, light sharpen, WebP 95) from 1086 × 1448 portrait sources and served at quality 92; `.crop` and `.plate` still count in source pixels. `Gallery` (`lib/gallery.ts`) is one card that plays its renders in an endless loop beside a written list; there is no manual browsing (client, 2026-12-22). From 64rem up the picture runs the full height of the section and out to the page edge, with the caption on it; the `/faq` photo does the same on the left (client, 2026-12-22). The contact wave sits at the left there, clear of the picture. Each render rests 2.5s, dissolve 0.9s included, and the list marks the one on screen. A small pause button stays for WCAG 2.2.2; reduced motion keeps the dissolve and drops the scale. Amenities on `/` (five, from the spa below ground up to the roof; lifts and parking are not listed as amenities), interiors on `/residences`. Home poster: pool-day. Between the amenities and the shore on `/`, `Vista` is a single edge-to-edge picture (shore-dusk) with no words, one screen tall and fixed to the viewport like the hero: the chapters slide off and over it (client, 2026-12-22). Above 40rem it is closed in 1.38× on the right, so the red neighbouring tower stays out of frame.

**Confirmed by the client (2026-12-21):** 29 floors above ground, 4 below (parking −1 to −3, spa −4). Copy says 29 (`STORIES`). **Open:** the deck still draws a 28-level wavy tower (`LEVELS`); the real massing is being explored in `app/lab/altitude`.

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
