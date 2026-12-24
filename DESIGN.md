# The Ionis Grand: design system and motion spec

State of the site on **2026-12-22**. This file says how the site is built today and how to build the next page. Read it with `CLAUDE.md`. Where a number here and the code disagree, the code wins: fix this file.

**Contents**
1. Concept and voice
2. Rules that are settled
3. Colour
4. Type
5. Space, shape, depth
6. Layout and section sizes
7. Components to reuse
8. Adding a new page
9. Pages as built
10. The deck
11. Motion
12. Media
13. Building facts and honesty
14. Contact and data
15. Search, previews and AI crawlers
16. Accessibility and performance
17. Stack, files, commands
18. Rejected: do not propose again
19. Open items

---

## 1. Concept and voice

**Every floor is a horizon.** At height *h* the sea horizon sits at eye level. The gold slice a visitor drags up the tower *is* that horizon.

- The home page says it in words (`Story`).
- `/residences` lets you operate it. Below the slice the tower is **built** (photographed façade), above it still **drawn** (hairline elevation). The slice then opens into that floor's blueprint: one element, one move.

Boldness is spent on the tower. Everything around it stays quiet.

**Audience.** International buyers and design-literate investors, often on a phone. The job: make them ask for the private dossier of one residence, or a viewing.

**Voice.** Plain, exact, unhurried. Short words a buyer understands at once. Physical nouns (walnut, brass, travertine), real numbers with units, no virtue words about ourselves. Buttons are a verb and an object ("Explore the residences", "Arrange a viewing"). The site is written in six languages, Albanian first (§20). **Body copy speaks to feeling (client, 2026-12-23):** a line should make the reader want to be there, not list what is there ("By day, the sea calls you out. By night, the lights call you home."). Two or three short sentences, addressed to "you". Lists, answers and the dossier stay plain and exact.

**Client wording that must stay as written:** "The home you want, we have it." (`/residences`).

---

## 2. Rules that are settled

| Never | Instead |
| --- | --- |
| Eyebrow above every heading by reflex | Most headings stand alone. Eyebrows: landing heroes, residences teaser, amenities/interiors galleries, shore, questions pointer, day moments |
| Mono type | Montserrat with tabular numerals for telemetry |
| Pulsing "live" dots | Static availability marks, shape + text, labelled illustrative |
| Approximated logo | Logo v3 vectors (`public/brand`, `Monogram`) |
| Invented proof, awards, quotes, services, prices, dates | Only confirmed facts (§13) |
| Success messages that lie | The form says "sent" only after real delivery |
| Glass everywhere | Glass only where something moves behind it: deck HUD, scrolled nav, sheets, the clock on the pool plate |
| A second blue, blue glows, blue-to-blue gradients, a new accent | §3 |
| Default card grids, centred hero + 3 features, stock icons for features | Editorial composition, pictures that bleed, drawn marks |
| Two chapters in a row with the same composition | Change tone, side of the picture, or bleed |

---

## 3. Colour

**Only these five.** (`CLAUDE.md` §4.2, client, 2026-12-22.) All tokens are `oklch` in `styles/tokens.css`: primitive → semantic → component.

| Colour | Value | Token | Use |
| --- | --- | --- | --- |
| **Blue** (Ionian) | `oklch(0.172 0.045 259)` | `--obsidian-950` = `-900` | every dark ground; ink on white |
| **White** (cold) | `oklch(0.982 0.002 250)` | `--frost-100` | every light ground |
| **Ivory** | `oklch(0.955 0.012 75)` | `--ivory` | type on blue |
| **Gold** on blue | `oklch(0.845 0.078 80)` | `--champagne-300` | accent and the solid action |
| **Gold** on white | `oklch(0.5 0.094 68)` | `--brass-600` | accent on light (contrast) |

Allowed lighter steps, nothing else:

| Token | Value | Use |
| --- | --- | --- |
| `--frost-50` | `0.993 0.001 250` | soft highlight in a light ground, text on a blue button |
| `--frost-200` | `0.966 0.003 250` | foot of a light ground |
| `--frost-300` | `0.915 0.004 250` | picture placeholder |
| `--champagne-200` | `0.905 0.046 84` | hover on the gold action, highlights |
| `--champagne-400` | `0.775 0.098 76` | glow of the gold slice |
| `--obsidian-800` / `-700` | `0.212 0.045 259` / `0.275 0.05 259` | raised controls on blue only |
| `--ivory-muted` / `-faint` | `0.775 0.018 75` / `0.715 0.02 245` | secondary type on blue |
| `--walnut-900/700/500` | `0.235 0.028 45` / `0.36 0.04 45` / `0.455 0.042 47` | legacy: only the placeholder behind `.crop` |

The word "travertine" in older comments means today's cold white.

### Semantic tokens: use these in components
A section sets `data-tone="light"` or `data-tone="dark"` and everything follows. Never write a literal colour in a component.

| Token | On dark | On light |
| --- | --- | --- |
| `--surface` | blue | `frost-100` |
| `--ink` | ivory | blue |
| `--ink-muted` | ivory-muted | `oklch(0.45 0.035 255)` |
| `--accent` | champagne-300 | brass-600 |
| `--line` / `--line-strong` | ivory 14% / 32% | blue 14% / 32% |
| `--line-field` | ivory 50% | blue 50% |
| `--focus` | champagne-300 | brass-600 |
| `--action` / `-ink` / `-hover` | champagne-300 / blue / champagne-200 | blue / frost-50 / obsidian-700 |
| `--glass`, `-dense`, `-line`, `-sheen`, `-shadow` | blue glass | white glass |

So the solid button is **gold on blue** and **blue on white**.

### Exceptions, on purpose
- `--plan-*` (paper, slab, wall, line, fine, glass, sea, pool, lamp): the blueprint's inks, nowhere else.
- Form error: `oklch(0.52 0.16 38)` border, `oklch(0.48 0.15 38)` text (`contact.css`). No token yet.
- The day/night switch draws a small sky with its own gradient, and the night ground has a warm lamp glow.
- Scrims over photographs: the blue with alpha, `oklch(0.172 0.045 259 / 0.x)`.
- Browser bar and manifest: `themeColor` `#040f23` (the blue in hex).

### Contrast (WCAG 2)
On `frost-200`: ink 17.3, muted 6.7, brass 5.5. On blue: ivory 16.7, muted 9.4, faint 7.6, champagne 11.8. Text over film or photographs is measured against the painted pixels, not a token. Transparent tints use `color-mix(in oklab, …)`: relative `oklch(from …)` loses the hue of near-neutrals in Chrome.

Floors, measured on the painted pixels in five languages (2026-12-23); do not go below them:
- **Form fields and the day/night rail** use `--line-field` (3:1). `--line` and `--line-strong` are decoration, never the only edge of a control.
- **Placeholders** use `--ink-muted`, not the browser's half-strength ink.
- **Type over a film or photograph:** on pure white, ivory needs this much blue behind it: 0.49 for large type, 0.61 for small. Gold: 0.59 and 0.71. The home hero's pool holds this for large type, so a new film needs no new shade.
- **Small type on glass over a photograph** (clock, scrolled bar): blue at 0.66 or more, ivory, never `--ivory-muted`.
- **Words on the blueprint** keep a halo of `--plan-paper`, so no line cuts a letter.

---

## 4. Type

| Role | Face | Notes |
| --- | --- | --- |
| Display | **Cormorant Garamond**, roman + italic | Kept thin. All `h1`–`h3` are **uppercase** by default (`base.css`) |
| Text / UI | **Montserrat** | Body, buttons, labels, telemetry |
| Figures | **Montserrat** everywhere | `app/fonts/montserrat-latin.woff2`, ranged to `%`, `0–9`, `°`, `size-adjust: 90%`, first in the display stack, so numbers inside serif headings match |

Loaded with `next/font` in `app/layout.tsx`. Variables: `--face-display`, `--face-text`, `--face-data` (Tailwind: `font-display`, `font-sans`, `font-mono`).

### The section heading (one for every chapter)
Copy this exactly for a new chapter title:

```css
.x-title {
  font-family: var(--face-display);
  font-size: var(--type-heading);      /* clamp(1.5rem, 6.4vw, 2.25rem); ≥64rem: min(3.1vw, 3.25rem) */
  font-weight: var(--weight-heading);  /* 300 */
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.x-title em { font-weight: var(--weight-heading); color: var(--accent); }
```

A heading is **two short halves**: roman, then `<em>` italic. "Choose a floor, *then the view.*" · "Everything, *under one roof.*" · "Drive in, *ride up.*" The accent colour on the `em` is used on teaser, gallery, inclusions, homes, shore and day headings; contact and FAQ headings leave it in ink.

### Other sizes

| Use | Value |
| --- | --- |
| Hero title (`.hero-title`) | `clamp(1.75rem, 0.9rem + 2.7vw, 3.5rem)`, 400, line 1.08, tracking 0.01em, centred, one line; upright phones `clamp(1.125rem, 5.4vw, 2.25rem)` |
| Story title | `clamp(2.5rem, 1.6rem + 2.9vw, 4.75rem)`, 300, line 0.9 |
| Lead | `--type-lead` `clamp(0.9375rem, 0.9rem + 0.18vw, 1.0625rem)`, line 1.55 |
| Body | `--type-body` 0.875rem, line 1.6–1.65. Small on purpose |
| Label / data | 0.75rem. Data tracking 0.08em, tabular |
| Eyebrow | 0.75rem, uppercase, tracking 0.18em, `--accent` |
| Nav links | 0.6875rem uppercase, tracking 0.22em |
| Form inputs | display face 1.25–1.625rem, never under 16px |

Also defined: `--type-hero`, `--type-display`, `--type-title` (Tailwind `text-hero/display/title`), for large moments.

---

## 5. Space, shape, depth

- **Gutter** `--gutter: clamp(1.25rem, 3.2vw, 3.5rem)`. All copy aligns on it.
- **Phone section padding** about `clamp(3.5rem, 10vw, 5rem)` top and bottom.
- **Radius** by role: `--radius-stone` 3px (panels, photos in a frame), `--radius-pill` (buttons, chips), `--radius-sheet` 28px (phone sheet top).
- **Hairlines** 1px, `--line`.
- **Layers:** media 0 · chapters after a hero 1 · copy 2–3 · `--z-nav` 50 · `--z-sheet` 60 · `--z-cursor` 90 · `--z-grain` 95.
- **Grain:** one fixed SVG noise tile at 2.6% (`.grain`), no blend mode.
- **Seam:** `--seam-wave` adds room at the foot of the shore chapter.
- There is no custom cursor. Hover feedback lives on the element.

---

## 6. Layout and section sizes

| Section | From 64rem up | Phone |
| --- | --- | --- |
| Hero (every page) | exactly `100svh`, no `min-height`, at any window size or zoom | exactly `100svh` |
| Every other chapter | `--chapter-h: clamp(34rem, 72svh, 48rem)` (648px at 1440×900) | follows its content |
| Still pictures (`Vista`, afternoon spa) | as the row above | `--still-h`: `60svh`, the picture itself still fixed to the whole screen |
| Altitude deck `#tower` | `max(100svh, 36rem)` | same |
| Contact form, contact info, inclusions, home sizes, questions pointer, legal text | follows its content (form: at least `--chapter-h`) | follows its content |

New chapters use `var(--chapter-h)`, never their own height. On the home page the story's picture and frieze make one `--chapter-h` together.

**Breakpoints:** 40rem (phone), 48rem (lists gain columns), **64rem** (desktop composition), 72rem (deck gains rail and side panel), 75rem (nav links replace the menu button). Shapes matter too: `orientation: portrait`, `min-aspect-ratio: 5/4` and `3/2` pick film crops.

**Composition patterns in use**
- **Bleed gallery:** picture full height to the page edge, words beside it. Width `clamp(26rem, 62svh, 44vw)`. The picture changes sides down the page: story left, residences right, amenities left.
- **Overlap:** a large picture with a smaller near one lapping it (`/amenities`).
- **Held picture:** fixed to the screen while chapters slide over it (`Vista`, afternoon spa).
- **Two even columns** of small drawn marks + one sentence (`Inclusions`).
- Alignment is left on the gutter; the curtain, hero titles and `Vista` headings are the only centred compositions.

---

## 7. Components to reuse

| Need | Use | Notes |
| --- | --- | --- |
| Page opening | `Hero` | §8. Never invent another |
| Page close | `Curtain` | "The Ionis Grand · Vlora Waterfront · Ionian Sea", light tone, last child of `main` |
| Legal document | `LegalPage` | Hero, then numbered clauses beside contents that follow the reader. Words are a `Legal` in `lib/copy`; `values` fills `{names}`; an unconfirmed detail shows as `.legal-gap` |
| Company details | `BusinessDetails`, `LegalDetail` | Name, NIPT, registered address, legal email, phone, all from `siteConfig.legal`; labels in `shell.company`. At the foot of every page, in the terms and in the privacy policy. Never write one of these values anywhere else At the foot, name and NIPT are left out (`contactOnly`, client 2026-12-23); terms and privacy show all five. |
| Policy links at the foot | `LegalLinks` | A real `<footer>` after `main`, mounted once in the layout. A new policy: one line in `POLICIES`, its word in `shell` |
| Refund note by a button | `RefundLink` | Under every button that starts an inquiry: form, dossier, amenities, questions. `newTab` beside a form being filled |
| First-visit reset | `Fresh` | Wrap every page. Next (`cacheComponents`) keeps left pages alive; this remounts them |
| Heading with line reveal | `MaskedHeading` (`id`, `start`, `as`) | Default `start="top 80%"`; chapters use `85–90%` |
| Full-bleed held picture with a heading | `Vista` | `title` (a short name, then `<em>` with one plain line), `src`, `alt`, `sizes`, `position`, `wide`, `original`, `className="vista-band"` (low band on wide screens). The picture is always fixed to the screen, phones included (client, 2026-12-22); its heading moves with the page, by plain scroll and no script (client, 2026-12-23) |
| Picture loop + written list | `Gallery` | `id`, `eyebrow`, `title`, `lead`, `tone`, `side`, `shots` (`lib/gallery.ts`), `more` |
| Primary button | `.pill .pill-solid` inside `Magnetic pull={0.25}` | min height 44px, press scale 0.97, arrow `ArrowRight size={15} strokeWidth={1.75}` |
| Secondary button | `.pill .pill-glass .glass` | |
| Round icon button | `.icon-button` | 44 × 44px |
| Text link | accent, 0.8125rem, 600, arrow slides 3px on hover (`.gallery-more`, `.home-link`) | |
| Panel over moving content | `.glass` (+ `.glass-dense`) with `backdrop-blur-xl` | |
| Telemetry text | `.data` | |
| Rolling numbers | `Reel` | |
| Availability | `StatusMark` | |
| Logo | `Monogram` (`weight={5}` at small sizes) | |
| Floor link into the deck | `LevelLink` / `visitLevel()` (`lib/deck.ts`) | |
| Contact rows | `ContactChannels` with `contactChannels()`; `LocalTime` | Ruled rows on phones, two columns from 40rem, four from 64rem; gold rises from the foot on hover |
| Dialogs, tabs, accordion, drawer | **Base UI** (`@base-ui/react`) | |
| Cookie band and settings | `CookieConsent` (in the layout), `CookieSettingsButton` (last in `LegalLinks`) | §14. Always blue, gold horizon as its edge. The two answers weigh the same; the only solid button is "Save choices" |
| Icons | Lucide, thin (1.25–1.75) | No emoji. Feature lists use `InclusionMark` drawings |

`Strip` (home frieze: 29 Stories · Architecture by XDGA · Vlora Marina · Five-Star Hotel · Vlora Waterfront · Old Beach Park) loops on its own clock (2.25s per fact), not on scroll.

---

## 8. Adding a new page

**Skeleton** (`app/[lang]/<name>/page.tsx`):

```tsx
export const generateMetadata = () => pageMetadata("/name", "name"); // words in meta.pages

export default async function Page() {
  const copy = await currentCopy();
  return (
    <Chapters of={["name"]}>            {/* only the words its client parts need */}
      <Fresh>
        <main id="content" tabIndex={-1}>  {/* the skip link lands here */}
          <Hero
            id="name-top"
            eyebrow={copy.name.eyebrow}
            title={<Title of={copy.name.title} />}
            photo={{ src: "/images/renders/….webp", alt: copy.name.alt, position: "50% 50%" }}
          />
          {/* chapters */}
          <Curtain />
        </main>
      </Fresh>
    </Chapters>
  );
}
```

**Every chapter:**

```tsx
<section id="…" data-chapter data-tone="light" aria-labelledby="…-title">
```

`data-chapter` and `data-tone` are how the nav takes its colour. Without them the bar is painted wrong. `data-nav="away"` hides the bar over a full-screen instrument.

**Hero rules**
- The only `h1` of the page lives in the hero; chapters use `h2`.
- One photograph per page, chosen for what the page is about. Passing `photo` means the home film is never downloaded.
- **Home only** (client, 2026-12-23): without a `title`, `Hero` shows the sign: v3 logo (`.hero-mark`), the name "The Ionis Grand" as the `h1` (`.hero-name`), then "Sculpted by *Light & Sea*" (`.hero-line`). The name keeps the centre line.
- The title sits on the exact centre line of every hero (client, 2026-12-22); the eyebrow hangs above it. `.hero-copy` carries a soft blue text shadow for every page.
- Do not change the title's weight, size or centring per page. If the title is unreadable, deepen only that page's `.hero-light` (see `/residences`, `/contact`, `/amenities`).
- Portrait sources: set `position` so the subject survives the desktop crop.
- A loop of its own may lie over the photograph through `film`.
- Everything after the hero slides up over it (`.hero ~ *`).

**Styles:** one file `styles/<name>.css`, imported in `app/globals.css`. Semantic tokens only.

**Wire it up**
1. `ENTRIES` in `components/ui/site-index.tsx`, its word in `shell`, for the nav. Pages only, never home chapters.
2. `routes` in `src/lib/site-config.ts` for the sitemap.
3. `app/llms.txt/route.ts` if AI search should know it.
4. Every word goes in `lib/copy`, in all six files; `npm run copy` finds what is missing. Links are `LocalLink`, written without a language.

**Before "done":** check 1440×900 and 390×844, console clean, no horizontal scroll, reduced motion usable, keyboard path (`CLAUDE.md` §5). `npm run typecheck` and `npm run lint`.

---

## 9. Pages as built

**Nav (all pages):** Residences · Amenities · Contact · Questions. Wordmark leads home (on home: back to top). No Home button. Below 75rem a "Menu" button opens a full-screen centered menu: monogram (link home), Home and the pages in the display face, Call and WhatsApp, then the closing signature of the home page (THE IONIS GRAND, gold horizon, place). No numbers, notes or eyebrow labels (client, 2026-12-22). The bar is clear at the top, turns to frosted glass in the chapter's tone after 50px, hides going down, returns going up. A 1px gold scroll line sits on the right.

### `/` Home
| # | Chapter | Component | Tone | What it is |
| --- | --- | --- | --- | --- |
| 1 | Hero | `Hero` + `HeroFilm` | dark | Film over `pool-day`. Logo, name, "Sculpted by *Light & Sea*" |
| 2 | Story | `Story` + `Strip` | light | `tower-family` left, "Every floor *is a horizon*", gold frieze below |
| 3 | Residences pointer | `ResidencesTeaser` | dark | "Choose a floor, *then the view.*", three facts, `tower-garden` right |
| 4 | Amenities | `Gallery` | light | Five renders looping, picture left, link "Spend a day here" |
| 5 | Vista | `Vista` | — | `shore-dusk`, two crops, fixed. "Three towers *by Xaveer De Geyter Architects*" |
| 6 | Shore | `World` | light ⇄ dark | "The same shore, *twelve hours apart.*", day/night switch |
| 7 | Questions pointer | `FaqTeaser` | light | "More questions *about The Ionis Grand?*", "Read the answers" |
| 8 | Curtain | `Curtain` | light | |

Order of thought: first what is for sale, then where it stands. The client still wants another look at the last two chapters.

**Shore (day ⇄ night).** Pool plate (8 columns) and promenade plate (4, a step lower). The switch is a small sky: a sun orb that turns into a moon as the sky deepens. Night closes over the chapter in **nine horizontal louvres**, top to bottom (1.7s, `duskfall`), the night photograph settling from 106%. Text (`[data-ink]`) turns only once its louvre reaches it. A clock on the pool plate counts 12:00 → 00:00. Reduced motion: a plain crossfade.

### `/residences`
| # | Chapter | Component | Tone |
| --- | --- | --- | --- |
| 1 | Hero "29 stories. *Pick yours.*" + climbing film | `Hero`, `HeroLoop` | dark |
| 2 | "The home you want, *we have it.*" three sizes with area and levels; each opens its floor | `ResidencesIntro` | light |
| 3 | Elevation and blueprint deck (§10) | `Deck` | dark |
| 4 | "What comes *with every residence.*" ten items | `Inclusions` | light |
| 5 | "The roof lounge *high above the bay*" (`terrace-soft`, served `original`) | `Vista` | — |
| 6 | "Rooms that *face the water.*" interiors | `Gallery` | dark |
| 7 | Curtain | | light |

Floor plans in the intro were tried and dropped as too busy: words and figures only.

### `/amenities` — "One day at *The Ionis Grand*"
Approved 2026-12-22. The building told as one day; white until noon, the spa as the hinge, blue for the evening, white again.

| Chapter | Tone | Composition from 64rem |
| --- | --- | --- |
| Hero, `pool-sunset` with moving water (`PoolWater`) | dark | own framing on wide and upright screens (§12) |
| Arrival "Drive in, *ride up.*" | light | parking bleeds left, lifts overlap its corner |
| Morning "Run beside *the water.*" | light | gym bleeds right, yacht view a low strip to the left edge |
| Noon "Lunch, *then the roof.*" | light | restaurant hangs from the top, roof lounge stands on the bottom |
| Afternoon "Four levels down, *still water.*" | dark | spa on the right 64vw, held still, under one long even fade from the blue to the far edge (client, 2026-12-23). Title on one line from 100rem, two below. Phone: `--still-h`, words at its head, clear of the guest |
| Evening "The pool *by evening.*" | dark | champagne cabana bleeds right, lit water overlaps lower left |
| Directory "Everything here, *and where.*" | light | lobby board of eight lines (lobby, parking, housekeeping and security left out as expected of any residence, client 2026-12-23) + "Arrange a viewing". Phone: name and place only |
| `Vista` `pool-deck-wide` "The day ends here *between the bar and the pool*", `Curtain` | | |

`pool-deck-wide` is `4.png` + `4.1.png`, two halves of one render, joined 829px apart (3830 × 2896).

### `/contact`
1. Hero "Request a *private viewing*", lobby film over `lobby-hall` (position `76% 74%`, which keeps the name on the wall below the title).
2. `contact-sheet` (light): `entrance-arrival` render left (5fr, no zoom, about 30% cut, mostly below the knees), "Tell us your *interests.*" + form right (6fr).
3. `Vista` `bar-host`, "Meet us in Vlora *viewings by appointment, beside the marina*", `vista-band`: a low band (60svh) on wide screens; `--still-h` on phones, on the two people at the bar.
4. `contact-info` (dark): "Your view begins *with a hello.*" with one line beside it, then Email, Phone, WhatsApp and Instagram, each with its icon; sales gallery address and Vlora time below.
5. Curtain.

### `/faq`
1. Hero "Before *you ask*", bay film over `bay-evening` (position `54% 72%`, scaled 1.2 from the foot, so the title lies on the dark trees below the towers).
2. `Faq` (light): `tower-pines-soft` picture (softened from `tower-pines`, used nowhere else), three topics (The building, Residences, Buying) in a segmented control whose fill slides by `layoutId`, accordion with the first question open, "Not answered here?" → `/contact`. Numbers come from `lib/building.ts`; no prices, dates or legal terms.
3. Curtain.

### `/terms-and-conditions`
Linked from the footer and the contact form, not from the nav. One quiet page, no gallery or `Vista`.
1. Hero "Terms *and conditions*", still `vlora-night` (position `62% 45%`, which lays the title along the sea horizon, above the city lights). The eyebrow is the date of the last change: change `updated` in the page whenever the text changes.
2. `legal-doc` (light, follows its content): "What you see here, *and what you sign.*" Ten clauses: business details (`BusinessDetails`, through `parts`), use, intellectual property, renders and plans, prices and availability, inquiries and reservations, liability, consumer rights, governing law (Republic of Albania), changes and languages. The first sentence of each (`gist`) is set larger and carries the point. Contents stay in view from 64rem; a gold rule marks the clause being read.
3. Curtain.

### `/privacy-policy`
Linked from the footer and the contact form's consent box.
1. Hero "Privacy *policy*", still `promenade-night` (position `100% 28%`, so the title lies on open sky). The eyebrow is the date of the last change: move `UPDATED` in the page whenever the text changes.
2. `LegalPage` "What we ask, *and why.*": nine clauses: who is responsible, what is collected, purpose, legal basis (GDPR and Albanian Law No. 124/2024, which replaced Law 9887/2008), retention, processors, rights, the right to object (its own clause, because both laws ask for it to stand apart), contact. Lists of facts are `rows` on a clause (`.legal-rows`): term, text, and the article it rests on.
3. Curtain.

It describes what the site does today: the inquiry form, `ionis-lang`, `ionis-consent`, hosting. A new form field, script or processor changes this page in the same commit.

### `/refund-policy`
1. Hero "If your plans *change*", `bay-glow` (position `50% 30%`; client, 2026-12-23: a render used nowhere else).
2. `LegalPage` "What comes back, *and when.*": four clauses for hotel stays, four for residences (deposit, cancelling, changing, not refunded), one on how a refund is paid.
3. Curtain.

Its eleven figures live in `lib/refund.ts`, once for all languages. While any is empty it prints `[PLACEHOLDER]`, the page calls itself a draft, carries `noindex` and stays out of the sitemap; filling the last one lifts all of that.

### `/cookie-policy`
Linked from the footer, the consent band and its settings.
1. Hero "Cookie *policy*", still `wardrobe` (things kept, in order, behind clear glass) at `50% 84%`, so the title lies on the dark drawers. Its own `.hero-light` holds the white shirts back on phones.
2. `LegalPage` "What we keep, *and why.*": what a cookie is, what this site uses, the rules behind it, changing the choice, the browser's own settings, links to other sites, changes. Two clauses carry more than words, through `parts`:
   - **Table** (`CookieTable`): one table, three groups (Strictly necessary, Analytics, Marketing) with name, purpose, provider and duration. Below 48rem each row becomes a small block with its column names beside it.
   - **Choice** (`CookieChoice`): what this browser has been told, updated live, and the button that opens the settings.
3. Curtain.

The rows come from `lib/cookies.ts`, their words from `cookiePolicy` in `lib/copy`. Analytics and marketing hold one marked placeholder each, because no service is chosen. Before a script enters `lib/consent-scripts.ts`: fill in its real rows, move `POLICY_DATE`, and raise `VERSION` in `lib/consent.ts` if a category changes meaning.

### `/accessibility`
Linked from the footer.
1. Hero "Accessibility *statement*", still `garden-water` (position `50% 55%`; client, 2026-12-23: a render used nowhere else), its light deepened in `styles/accessibility.css`. The eyebrow is `CHECKED` in the page: the day of the last check, not of the last edit.
2. `LegalPage` "The same view, *for everyone*": five clauses: standard, what works, what does not yet, how we checked, contact.
3. Curtain.

It states facts about the site. A change that breaks one, or closes a gap, changes the sentence in all six languages in the same commit. Never write "compliant" without an outside audit.

### Any other address (404)
`[...missing]` calls `notFound()`, so `not-found.tsx` opens inside the site's own frame, in the visitor's language: hero "This page *does not exist*", still `shore-dusk`, bar and footer as the ways out. Status 404, `noindex`. Next sends an empty document here and draws the page by script.

---

## 10. The deck

**Stage A, elevation.** One flat blue, no grid, no ground line; the tower's reflection below its foot. Left: the heading "Choose your *altitude*", one sentence of help, four zone pills with what is there. The rail is a quiet scale; its marker is a gold plate with the floor number and a short lead to that floor, so no line crosses the stage. A glass card: level, zone, **Height, View, Homes**, then "Enter Floorplate". The full layout starts at 72rem.

**Stage B, blueprint.** The slice opens into a nearly full-bleed plan. Level and facts top left, compass rose, dossier right, residence pills and zoom at the bottom.

**Dossier.** Status, typology, floor, altitude, view dial, interior/terrace bar labelled "Illustrative Layout". Available: "Request Private Dossier" → `/contact?residence=22A`, which pre-fills the form message. Not available: "See 23A, available" (nearest floor, same position).

**Phone.** Recomposed: tower, a **horizontal level wheel** (native scroll-snap, 48px per floor, a haptic tick where supported), a one-line glass HUD, the button. Controls stay in the lower third. The dossier is a bottom sheet (Base UI Drawer).

**Controls.** Rail (drag, click, arrows, PageUp/Down, Home/End, Enter or Space to open the floor), tower (hover previews, click sets, drag; a finger only taps so it can scroll), zone pills, floor steppers, wheel. Blueprint: buttons, pinch, drag when zoomed, `+` `−` `0` and arrows.

### Numbers computed, not typed
- Altitude = level × 3.4 m (22 → 74.8 m).
- Horizon = 3.57 × √altitude km (22 → 30.9 km).
- Areas are measured from the plan geometry (`lib/plan/`).

### Zones
| Levels | Zone | Pill lands on |
| --- | --- | --- |
| 01–02 | Grand Lobby & Podium (only "lobby" in the other languages: "podium" reads as a winners' stand) | 1 |
| 03–08 | The Ionis Hotel Suites | 6 |
| 09–26 | Private Residences | 18 |
| 27–28 | Sky Penthouse Collection | 28 |

The deck opens on level 22.

### Plates: interior / terrace, m²
| Plate | A | B | C | D |
| --- | --- | --- | --- | --- |
| Hotel 03–08 | 103 / 47 | 81 / 20 | 81 / 20 | 103 / 47 |
| Residences 09–26 | 179 / 53 | 81 / 22 | 81 / 23 | 179 / 54 |
| Penthouses 27–28 | 205 / 125 | 205 / 125 | — | — |

### Availability (never colour alone)
| State | Mark | Plan fill |
| --- | --- | --- |
| Available | ring with centre dot | faint champagne |
| Reserved | half disc | diagonal hatch |
| Sold | crossed ring | dimmed, cross hatch |

### Elevation asset
`public/images/elevation/tower-facade.png`, a frontal night render. `npm run media` (`scripts/build-elevation.mjs`) measures the 58.4px slab pitch, keys out the background and builds a 732 × 1800 frame at 60 units per floor, in `facade-dim`, `facade-night`, `facade-lit`. Slice, rail ticks and hit areas share that coordinate system.

---

## 11. Motion

One clock: GSAP's ticker drives Lenis (`lerp 0.095`, `wheelMultiplier 0.95`), Lenis drives ScrollTrigger. GSAP and plugins are registered once in `lib/gsap.ts` (`useGSAP`, `ScrollTrigger`, `SplitText`, `CustomEase`); defaults: `architecturalReveal`, 1.1s. React side: `LazyMotion` (strict, use `m.*` from `motion/react-m`), `MotionConfig reducedMotion="user"`.

### Eases (`lib/motion.ts`, mirrored as CSS `--ease-*`)
| Name | Bezier | CSS | Job |
| --- | --- | --- | --- |
| `architecturalReveal` | `0.16, 1, 0.3, 1` | `--ease-reveal` | entrances, line reveals, image masks |
| `curtainLift` | `0.77, 0, 0.175, 1` | `--ease-curtain` | on-screen moves |
| `duskfall` | `0.45, 0.02, 0.3, 1` | `--ease-dusk` | day ⇄ night, picture dissolves |
| `silkExit` | `0.32, 0.72, 0, 1` | `--ease-silk` | sheets, panels, exits |
| `touch` | `0.23, 1, 0.32, 1` | `--ease-touch` | hover, press |

### Durations
press 0.14 · hover 0.22 · panel 0.42 · panel exit 0.3 · day/night 1.7 · reveal 1.1 · gallery shot 2.5 (CSS: dissolve 0.9, settle 1.8). Exits about 70% of entrances. `scrub` 0.8.

### Springs
| Name | stiffness / damping / mass | Job |
| --- | --- | --- |
| `glide` | 170 / 26 / 0.9 | slice, numerals (default `MotionConfig`) |
| `step` | 420 / 42 / 0.9 | keyboard steps |
| `catch` | 900 / 60 / 0.9 | closing the gap to a grabbing pointer |
| `morph` | 78 / 18 | slice → blueprint |
| `fold` | 150 / 25 | blueprint → slice |
| `camera` | 170 / 26 | blueprint pan and zoom |
| `tactile` | 420 / 32 | pills, knobs, magnetic buttons |

### The patterns, ready to reuse
| Moment | Motion |
| --- | --- |
| Heading | `MaskedHeading`: lines rise from `yPercent 118`, stagger 0.11, once |
| Picture opening | `clip-path: inset(100% 0 0 0) → inset(0)`, 1.45s, image settles 1.12–1.16 → 1 over 1.8s, `start: "top 72–78%"`, once |
| Second picture | same, 0.18s behind |
| Overlapping picture | drifts `y 36 → -36`, scrubbed |
| Heading over a held picture | Plain page scroll. A scrubbed drift was removed: it lagged behind the page and shook against the fixed picture |
| Parallax in a frame | `yPercent` 3–7, `ease: "none"`, `scrub` |
| Drawn marks | wipe up from the ground, once |
| Gallery | new image dissolves over the old, scale 1.05 → 1; active list row gets a gold rule; pause button (WCAG 2.2.2) |
| Curtain | gold horizon draws `scaleX 0 → 1`, 1.6s |
| Button | `Magnetic` follows the mouse; press 0.97; arrow nudges 2–3px |
| Text link / row | arrow slides 3px; a gold hairline draws under rows (520ms) |
| Menu index | `clip-path` wipes down 620ms; monogram settles in, links rise 14px, staggered 55ms |
| Nav | 300ms slide, `silkExit` |
| Cookie band | rises from the foot 420ms, leaves 300ms, `silkExit`. Settings: sheet from below on phones, 14px rise from 40rem. Reduced motion: fades |

Body copy, list rows and form fields do not move.

### Opening
None (client, 2026-12-22: the first visit must show content at once). No loading curtain and no hero entrance: the poster and headline are painted by the first paint, and the film dissolves in over the poster when it can play.

### Hard rules
- Animate only `transform`, `opacity`, `filter`, `clip-path`. One exception, asked by the client: the FAQ answer animates `height` (420ms).
- No `linear` or default `ease` (only scrubbed tweens and the endless strip).
- Hidden starting states depend on `.js`, with a 6s CSS failsafe.
- One motion value per physical quantity; everything retargets from where it is. Escape closes one layer at a time.
- Page changes start at the hero, Back and Forward too (boot script + `TopOnNavigate`). No restored scroll, no jump to a `#anchor` from the address.

### Reduced motion
No Lenis, no films (not even downloaded), no scrub, no line reveals. Pictures stand open. Day/night crossfades in 0.3s. Everything stays reachable.

---

## 12. Media

- Originals in `public/images` and `public/video` are never edited. The studio's renders arrive in `renderat/` (not committed). The four originals with the AhA! Studios watermark are kept in `renderat/origjinale-me-watermark`: never put a watermarked file in `public`.
- Web copies: `public/images/renders/*.webp`, mostly 1086 × 1448 portrait sources upscaled 2× (lanczos, light sharpen, WebP 95), served at **quality 92**. `.crop` and `.plate` still count in source pixels.
- `next/image` everywhere, AVIF/WebP; `preload` only on the hero picture.
- Crops keep the neighbouring hotel's sign, garbled background lettering and the studio watermark out of frame (one exception: wide `/amenities`).
- **Films** are muted, never load under reduced motion or data saving, stop when chapters cover them, and in phone low-power mode start at the first tap.

| Film | Files | Notes |
| --- | --- | --- |
| Home | `hero.mp4` (0–7.8s), `hero-mobile.mp4` (35.3–47.6s; first pass 44.6–47.6s) | no hard loop cut: last frame held on a canvas and dissolved (1.4s). Phone film is letterboxed and reframed |
| `/residences` climb | `residences-climb-tall.mp4` (1080 × 1920), `-wide.mp4` (1920 × 1280, from 3:2) | 16s, 60fps, rises and returns; still = `facade-climb.webp`; both at `50% 5%` |
| `/contact` lobby | `lobby-wide.mp4` (2304 × 1896), `lobby-tall.mp4` (1080 × 1920, to 9:16) | 5.5s, 30fps, slowed to 0.625. Only the people come from the client's film; the room is the still `lobby-reception.webp`. The last 0.8s dissolve into the start. Both cuts line up only at `76%` across |
| `/faq` bay | `bay-soft-wide.mp4` (2560 × 1440), `bay-soft-tall.mp4` (1080 × 1920, to 9:16) | 6s, 30fps, slowed to 0.625. Only the water moves; the shore is one clean picture averaged from the film's frames, its magenta eased. The last 1.2s of water dissolve into the start. Softened on 2026-12-23: the earlier cut was over-sharpened, do not sharpen it again |
| `/amenities` water | `pool-sunset.mp4` (1440 × 768), `-mobile.mp4` (1080 × 576, ≤40rem), `-wide.mp4` (1280 × 192, from 64rem and 5:4) | only the water moves, cut by `clip-path` in `amenities.css`. `PoolWater` and the CSS use the same media query: change both |

- **`vlora-night-soft.webp`** (terms page): from the original with a median, mitchell upscale and light blur, client 2026-12-23. Do not sharpen it.
- **Vista crops:** `shore-dusk-centre` (landscape) and `shore-dusk-tall` (upright), towers on the centre line. `terrace-soft.webp` (2880 × 3840, softened from the over-sharp `terrace-day`, 2026-12-23; do not sharpen again) keeps full width; on phones it fills the screen like the others.
- `app/icon.svg` is the monogram; `npm run icons` draws favicon, Apple and manifest icons. The share pictures (§15) are the tower at night.

---

## 13. Building facts and honesty

**Confirmed (client):**
- 29 floors above ground, 4 below: parking −1 to −3, spa −4.
- Designed by **XDGA, Xaveer De Geyter Architects**, a Belgian studio (client, 2026-12-23). Credit them for the building only: not for the deck's illustrative plans, nor for the interiors.
- The hotel is **five-star** (client, 2026-12-23). What it offers to residents is not confirmed.
- Stands **between Vlora Marina and the Old Beach Park** (Parku i Plazhit të Vjetër) (client, 2026-12-23). Always "Old Beach Park" in English.
- On the Vlora waterfront; viewings by appointment at the sales gallery there.
- Lobby, fitness room, restaurant, roof lounge, infinity pool with cabanas, open-air evening bar, yachting from the marina, housekeeping and upkeep, spa with massages and treatments, security day and night, covered parking with lifts to the floors.
- The real building is **three attached towers** sharing levels 0–6; one stops at 6, one at 14, one continues to 29.

**Not confirmed, so never named or shown:** "branded residences" (no partner brand; removed 2026-12-23), tennis (in the promenade render), 24h concierge, valet, EV charging, rental management, children's area, meeting room, private storage. Which yachting service (trips or berths) is open.

**Claims (2026-12-23).** The full reading is in the terms; the copy must not say more than they do.
- No absolutes about space, views, answers or finish ("no limits", "every question", "down to the last detail"). No "private waterfront": the shore is not confirmed as private.
- What a residence includes is "planned", and only the signed contract sets it: never "comes with", never "final" for the dossier.
- Horizon distances and view angles say "about". Dates are estimates. The hotel's stars are "planned, subject to official classification" wherever the hotel is explained.
- `shell.illustrative` stands at the foot of every page and covers pictures, plans, areas, views and availability. It is the only place outside the terms that says so for the pictures: the "Artist’s impression" mark on them was removed (client, 2026-12-23). Do not bring it back.

**Illustrative:** layouts, areas, availability. Labelled so in the deck, the homes intro and the FAQ. "Sample availability" (`deck.sample`) stands beside every available, reserved or sold mark; remove it only when `LEDGER` in `lib/building.ts` holds real sales data. Prices and the completion date are not published.

---

## 14. Contact and data

- Contact details live only in `src/lib/site-config.ts` (`email`, `phone`, `whatsapp`, `instagram`); the WhatsApp greeting is `whatsapp` in `lib/copy`. An empty field shows "Available soon".
- `/api/contact` posts to `REQUEST_WEBHOOK_URL` and answers ok only if the webhook accepts; without it the form says enquiries are not open. Hidden `website` field traps bots. Body limit 6000 characters.
- Required: name, email, "I am interested in", and the consent box below. Optional, and marked so: surname, phone, country of residence, message (data-minimisation review, 2026-12-23; replaces the same day's rule that only the message was optional). A phone number needs its prefix; a prefix without a number is not sent. Optional drop-downs offer "Leave empty". The form and `/api/contact` check the same rules.
- The send button is `disabled` until the form is hydrated. Before that the browser would submit it as a plain GET, with the name and email in the address.
- Nothing typed into the form is kept in the browser. The site stores only the language picked by hand (a cookie, one year) and the cookie choice (`ionis-consent` in localStorage: yes or no per category, and when it was made).
- Consent (client, 2026-12-23): a required box, never pre-ticked, after the message: "I have read the Privacy Policy and agree to the Terms & Conditions". The policy is read, not agreed to: inquiries do not rest on consent, and both the GDPR and Law 124/2024 want consent kept apart from other terms. It links to `/privacy-policy` and `/terms-and-conditions` in a new tab, so the form keeps what was typed.
- Choices: interest (`Residence`, `Hotel suite`, `Investment`, `Something else`, none preselected except from a residence dossier), in `lib/contact.ts`; the team always receives these English words, plus the visitor's `language`. No "Reply by", and every field is empty, with no example text (client, 2026-12-23). Countries and prefixes in `lib/countries.ts`, their translated names in `lib/copy/countries.ts` (`npm run countries`), flags (SVG, from `country-flag-icons`, MIT) in `public/flags`; drop-downs in `components/ui/pickers.tsx`.
- The old request dialog and `/api/request` were removed; the contact page is the one way in.

### Third-party content (audited 2026-12-23)

**No page embeds anything from another company**, and none asks another server for a file. So there is no click-to-load placeholder: there is nothing to put behind one.

| Looks external | What it is | Cookies |
| --- | --- | --- |
| Cormorant Garamond, Montserrat | `next/font/google` downloads them at build time; visitors get them from this site | none |
| Films, including the Google-made `hero.mp4` | files in `public/video`, played by `<video>` | none |
| Flags, icons, pictures | files in `public`, or drawn in the page | none |
| WhatsApp, Instagram, the browsers' cookie help, `idp.al` | plain links: nothing is asked of them until someone clicks | theirs, after the click |
| `REQUEST_WEBHOOK_URL` | called by our server, never by the browser | none |

**Before adding a map, a player or a booking widget:** no request to it may leave before the visitor clicks. Show a still from `public` in the site's own style, with a button that names the service, and create the `<iframe>` on that click. A video first asks whether it can be a file in `public/video`. List what the service stores in `lib/cookies.ts`. Scripts go through `lib/consent-scripts.ts`.

**Cookies (client, 2026-12-23)**
- Until a visitor answers, nothing optional is requested. The band never covers the title, takes no focus and does not stop the page, which gains the band's height (`--cookie-h`) at its foot so no focused control hides beneath.
- The choice lives in `localStorage` as `ionis-consent` (`lib/consent.ts`), with the moment it was made (`date`, ISO, UTC) and no expiry. Raise `VERSION` there when a category changes and everyone is asked again. Read it with `useConsent()`.
- **Every analytics or marketing script goes in `lib/consent-scripts.ts`, never straight into a page.** `ConsentScripts` loads it once its category is allowed. The list is empty today.
- Withdrawing a yes reloads the page, since a script that has run cannot be stopped. Cookies such a script left behind are not deleted: handle that when the first one is added.

---

## 15. Search, previews and AI crawlers

- `src/lib/site-config.ts` feeds metadata, JSON-LD (`src/components/seo/JsonLd.tsx`), `robots.txt`, `sitemap.xml`, `llms.txt` and the manifest. It is read at build time.
- Environment: `NEXT_PUBLIC_SITE_URL`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `REQUEST_WEBHOOK_URL` (`.env.example`).
- `src/lib/metadata.ts` writes each page's title, canonical, hreflang and link preview. `x-default` is English. Share pictures: `public/images/share/<lang>.jpg`, from `npm run share`.
- The page is its text: everything is in the server HTML; a heading broken with `<br>` keeps a real space before it; repeated copies are painted from `data-*` by CSS; the home `h1` opens with "The Ionis Grand: " for screen readers.
- Structured data says `Residence`, not `Hotel`/`LocalBusiness`. The deck carries `data-nosnippet` (sample availability).

---

## 16. Accessibility and performance

Target: WCAG 2.2 AA; met in part, and `/accessibility` says so in public (audited 2026-12-23). One `header`, `main`, `footer` and one `h1` per page, no heading level skipped; regions have different names. The skip link (`SkipLink`) moves the focus, not only the scroll, so every `<main id="content">` carries `tabIndex={-1}`. The closing signature in `Curtain` is a `p`: the name is already the home `h1`. An accordion is `h3` under a chapter heading and `h2` where the page has none. Focus is one global 2px ring in `--focus` (gold on blue, brass on white): never remove it without an equal, and never let a fixed bar cover a focused control. Touch targets ≥ 44px. A button or link names its object even when read alone; where the visible words are shorter, `aria-label` starts with those words and adds the rest ("Enter Floorplate, Level 22"). Sliders speak their value ("Level 22, 74.8 meters, Private Residences"). No hover-only affordances. `svh`/`dvh`/`lvh`, never a bare `vh` without one after it. Every picture's `alt` lives in `lib/copy`, in all five languages, and names who or what is in front. A hero film that only moves its still is `aria-hidden`, since the still's `alt` covers it; the home film shows more, so it carries `hero.film` as its label. No horizontal overflow, LCP < 2.5s, CLS ≈ 0. Security headers and image caching in `next.config.ts`. The Content-Security-Policy there allows this site only: a new outside service (analytics, map, player) needs its host added, or the browser refuses it. Inline scripts stay allowed because prerendered pages cannot carry a nonce.

**Keyboard.** Focus never falls back to the page: whatever removes the focused control hands focus to what replaces it (`focusShown` in `lib/deck.ts` picks the copy on show, as phone and desktop controls are both in the page).
- Dialogs, sheets and lists come from Base UI. A layer that covers other controls holds the focus, closes on Escape and gives focus back to what opened it. The phone dossier uses `modal="trap-focus"`, so a finger can still walk the plan.
- Deck: Enter or Space on the rail or wheel opens that floor; a floor link lands on the slider; "See 23C" lands on the new dossier's title.
- The bar hides by moving, never with `visibility: hidden`, so Tab can bring it back.
- No `tabIndex={-1}` on a `<video>`: Base UI reads it as a stop.
- Forms: every field has a `<label htmlFor>` beside it, not around it. A refused field gets `aria-invalid`, focus, and its message directly below (`note` in `contact-form.tsx`), until that field is edited. Failures of the sending itself stay next to the button.

**Known gap:** the films and the home strip start by themselves and have no pause button (WCAG 2.2.2, level A). The client decided against a pause button (2026-12-23): do not add or propose one. The statement names the gap, so keep that line.

---

## 17. Stack, files, commands

Next.js 16 (App Router, `cacheComponents`, `partialPrefetching`) · React 19 · TypeScript strict · Tailwind CSS 4 (CSS-first, `@theme inline` in `app/globals.css`) · GSAP 3.15 + `@gsap/react` · Lenis · Motion · Base UI · Lucide. Most styling is plain CSS with semantic class names per area.

```
app/            [lang]/ pages: /, /residences, /amenities, /contact, /faq, lab (not for production); api/contact
proxy.ts        which language an address opens in
components/     sections/ (chapters), ui/ (small pieces), providers/
hooks/          use-altimeter, use-camera, use-floor-drag, use-light, use-media
lib/            motion, gsap, scroll, building, plan/, elevation, gallery, inclusions, contact, deck, languages, copy/ (every word)
styles/         tokens, base, shell, hero, story, deck, blueprint, atmosphere, faq, residences, contact, gallery, amenities, accessibility
src/            lib/site-config.ts, components/seo/JsonLd.tsx
public/         images/, images/renders/, video/, brand/, icons/
```

`npm run dev` · `build` · `typecheck` · `lint` · `media` (elevation) · `icons` · `copy` (compares the translations) · `countries` · `share`.

---

## 18. Rejected: do not propose again

| Rejected | Note |
| --- | --- |
| Source Serif 4; Montserrat for headlines; heavier heading weights | the thin serif stays |
| Travertine / warm beige grounds | replaced by cold white |
| Any second blue (navy, sea, teal), blue glows | one blue |
| Deck background: sea swell with dashes; night view of the bay | show 2–3 options before any new deck background |
| Deck compass, horizon distance and per-unit marks on the stage-A card | too much |
| Sun-path diagram on `/amenities` | |
| Floor plans in the `/residences` intro | too busy |
| Circle reveal from the day/night pill | replaced by louvres |
| Contact chapter and wave on the home page | contact lives on `/contact` |
| Home button in the bar; home chapters listed in the nav | |
| Five inclusions to a row, item titles, rules between them | two columns |
| Manual browsing in the gallery | it plays by itself |

---

## 19. Open items

- **Massing:** the deck draws a 28-level single wavy tower (`LEVELS = 28`) while the building is 29 floors (`STORIES`) and three towers. Three redesigns sit in `app/lab/altitude`; the client has not picked. So the deck says 28 where the site says 29.
- **Cookie policy:** written by Claude, not by a lawyer; needs the same legal reading. `[ANALYTICS_COOKIE_ID]`, `[MARKETING_COOKIE_ID]`, their providers and durations wait for the client's choice of services.
- **Legal references** (checked against the official texts, 2026-12-23):
  - Data: GDPR and Law 124/2024. Cookies: ePrivacy Directive Art. 5(3) and Law 54/2024 Art. 158(6).
  - Consumers: Law 9902/2008 until Law 116/2026 enters into force, six months after its publication in Official Gazette 244 of November 2026. **In May 2027 change the `consumers` clause of the terms in all six languages.**
- **Draft notice:** the privacy policy, terms and cookie policy say under their lead that they are a draft template for a licensed attorney to review. Set `legal.reviewed` to `true` in `site-config.ts` once one has approved them; the notice then goes from all three.
- **Legal pages:** the contact form's consent box links to `/privacy-policy` and `/terms-and-conditions`. The client must approve both texts before the form opens.
- **Terms:** written by Claude, not by a lawyer. Before launch an Albanian lawyer must read them, and the five company details in `legal` in `site-config.ts` need their real values (marked gaps show at the foot of every page until then). They state that the Albanian text prevails over the translations: confirm.
- **Privacy policy:** written by Claude, not by a lawyer; needs the same legal reading, including whether an EU representative is required. `inquiryProvider`, `retentionMonths` and `euRepresentative` (GDPR Art. 27) in `legal` in `site-config.ts` wait for the client.
- **Refund policy:** eleven figures in `lib/refund.ts` wait for the client. The rules around them (deposit comes off the bill, move a deposit to another residence, deposit lost if the hold runs out) are Claude's draft, not confirmed facts: the client and a lawyer must approve them.
- **Domain:** not set; canonical links point to `https://example.com` until `NEXT_PUBLIC_SITE_URL`.
- **Launch details:** confirm the contact details in `site-config.ts` are the final ones; plot coordinates are rounded.
- **Home:** the last two chapters (shore, questions) are to be revisited.
- **Translations:** the first five were reviewed line by line on 2026-12-23; German was added on 2026-12-24. All six are open on the live site. No native speaker has read them yet.

---

## 20. Languages (client, 2026-12-23)

Albanian (main), English, Italian, French, Spanish, German. Nine were considered and five chosen; the client added German on 2026-12-24.

- **Addresses:** Albanian has no prefix (`/residences`); the others are `/en`, `/it`, `/fr`, `/es`, `/de`. `/sq` and `/al` lead to Albanian.
- **On arrival** the site opens by country: Albania and Kosovo in Albanian; Italian-, French- and Spanish-speaking countries in theirs; Germany, Austria and Liechtenstein in German; countries with several languages by the browser's; everyone else in English. A language picked by hand is kept for a year and wins. Addresses with a prefix never move anyone. Search engines and link previews are never moved either. The country comes from Vercel (`x-vercel-ip-country`), so on a local machine nobody is moved.
- **`lib/languages.ts`** is the one list. `checked: false` hides a language from the live site (menu, sitemap, hreflang, arrival; its addresses lead to English). All six are `true`.
- **`lib/copy/en.ts`** sets the shape; the other files must match it. Headings are `[roman, italic]`; `{names}` in braces are filled in and must survive translation. Register: sq "ju", it "voi", fr "vous", es "usted", de "Sie". Vlora is Valona in Italian. The dossier is "Exposé" in German. Names stay: The Ionis Grand, The Ionis Hotel, Vlora Marina, XDGA.
- **Chooser:** the current language as two letters in the bar, opening a list of names in their own language; one row of letters in the phone menu. No flags: a flag is a country, not a language.
- **Layout:** text runs up to a third longer than the English. Titles that never wrap must be checked in Albanian and Spanish, the longest.
- Decimals take a comma except in English.
