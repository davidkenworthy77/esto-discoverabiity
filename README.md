# Beyond Search — ESTO 2026

**Beyond Search: Rethinking Destination Discoverability** — David Kenworthy's
session at U.S. Travel's ESTO 2026, Philadelphia. Tuesday Aug 25, 10:15–11:00,
Franklin 3/4. 30 minutes plus Q&A.

A digital deck in the ESTO 2026 brand system. React + Vite + Tailwind. No hub,
no gate, no back end — one deck and the library it is built from.

Words: `src/deck/content.tsx` (on screen) and `SPEAKER-NOTES.md` (what you say).
Copy is David's; layout, diagrams and build order are the deck's.

```bash
npm install
npm run dev          # http://localhost:5178
```

| Route | What |
|---|---|
| `/` | The deck |
| `/kit` | The style library — palette, type, templates, every block |

## The two ways to read it

The same slides, two modes, toggled from the bar at the bottom of the screen.

**Present** — one slide at a time, scaled to fit the window and letterboxed.
`←` `→` `space` `Home` `End` `PageUp` `PageDown`, or click the left or right
edge of the stage. This is the mode you stand up with.

Several slides **build**: the fan-out cascade deals one search per click, the
10.6 holds a beat before the model comparison arrives, the visibility inputs
stack in one at a time. `→` finishes a slide's builds before it moves on and
`←` unwinds them, landing on the previous slide fully built. The pips in the
bottom bar show how many clicks are left. `Home` / `End` skip builds entirely.

No slide declares its click count by hand — it is computed from the highest
build step in the slide's own data, so the clicks and the content cannot drift
apart.

**Scroll** — every slide stacked, revealing as it arrives. This is the mode you
send someone afterwards: `?mode=scroll`.

The current slide lives in the URL hash, so `…/#12` opens on slide 12 and a
refresh mid-talk does not lose your place. `?still=1` disables every entrance
animation, which is what you want for screenshots.

## The canvas

**Every slide is exactly 1600 × 900 px and is scaled to fit whatever it is shown
on.** That single decision is what the deck rests on: because the canvas is
fixed, `text-[120px]` means the same thing on a laptop, on a ballroom screen,
and in the PDF. Nothing reflows, so nothing surprises you thirty seconds before
you present.

The cost is that slides letterbox on a phone rather than adapting to it. For a
conference deck that is the right trade.

## Writing the deck

The deck is data. [`src/deck/content.tsx`](src/deck/content.tsx) is an array of
objects; each names a template and its content. Nothing in it sets a colour, a
size or a spacing.

```tsx
{
  kind: 'stats',
  eyebrow: 'The picture today',
  title: 'Three numbers to start',
  stats: [
    { value: 68, suffix: '%', label: 'Share of delegates who said the same thing.' },
    …
  ],
}
```

- `kind` picks the template. `twoCol` and `oneCol` are the workhorses: a
  heading, then a **panel** in each column. Panels are the vocabulary —
  `bars` `table` `callouts` `tiles` `list` `bigStat` `searches` `radial` `rings`
  `loop` `pipeline` `fanOut` `cards` `photo` `heading` `banner`, plus `group`
  (stack them) and `row` (side by side). The rest of the kinds are whole-slide
  compositions: `title` `part` `bigCompare` `versus` `stack` `close` `closing`.
  All of them are listed in [`src/deck/types.ts`](src/deck/types.ts) and
  [`src/deck/panels.tsx`](src/deck/panels.tsx), and shown live at `/kit`.
- `at` on a panel is the click it appears on. Leave it off and the panel is
  there when the slide arrives.
- Wrap a phrase in `<Hl>` to highlight it. It picks up the accent colour that is
  legal on that slide's surface on its own; you never name the colour.
- Adding a slide is adding an object. Reordering the deck is reordering the
  array — slide numbers and the section chrome follow by themselves.
- If a slide needs a shape that is not there, add a `kind` and the arm that
  renders it in [`src/deck/render.tsx`](src/deck/render.tsx). Do not inline
  layout into the content file.

### Backup slides

Everything after the Q&A slide is backup, reachable but never presented in
sequence: the full mode-flip multiplier table, then the **layout appendix** —
one slide per template with placeholder copy, kept so the shapes stay browsable
from inside the deck. It lives in [`src/deck/archive.tsx`](src/deck/archive.tsx)
and is spread into the deck at the end of `content.tsx`. Don't delete it.

## The brand system

Six colours and two typefaces, from `assets-source/ESTO26_BrandGuidelines.pdf`.

| | | |
|---|---|---|
| Sky Blue | `#00AEEF` | primary |
| Capitol Blue | `#3256A6` | primary |
| UST Dark Blue | `#003055` | primary / web, and the text colour on light |
| Coral | `#E64A34` | accent |
| Liberty Red | `#C02A22` | accent / web |
| White | `#FFFFFF` | balance |

Citrus Gothic Solid for headlines (UPPERCASE, under six words, leading equal to
the type size). Gotham for everything else.

**Both typefaces are licensed and neither is on Google Fonts.** Until the real
files are installed the deck renders in Gabarito and Montserrat, which are close
in colour and weight but not identical. To ship the real thing: drop the `.woff2`
files into `public/esto/fonts/` and uncomment the `@font-face` block at the top
of [`src/index.css`](src/index.css). The Tailwind stacks already name the real
faces first, so they take over the moment they load.

A hex value written anywhere outside `tailwind.config.js` is a bug.

### Surfaces

Slides sit on flat colour, and `surface` is how a block knows which. Two contrast
rules from the guide are enforced in code rather than left to memory: coral is
never used on white, and Sky Blue is never used on coral. Ask a block for its
accent and you get the one that is legal there.

### Signature moves

- **The arc** — a duotoned photograph with an enormous circle punched out of it
  and the words inside the circle. Lifted from the client's own PowerPoint
  master, where it carries the title slide and every section divider.
- **Duotone imagery** — grayscale plus a multiplied brand ink.
- **Overlays** — required whenever text sits on a light photograph.
- **The wayfinder pin and the dotted rule** — the two marks lifted out of the
  logo that the brand allows as standalone graphics.
- **"Ideas That Travel" on a curve** — the texture device. One per slide, at
  most, and not on every slide.
- **Rounded vs square corners** — rounded (35px) for the primary call to action
  and the friendly register; square for anything less prominent.

## The library (`src/components/kit/`)

Every block takes a `surface` and animates in on mount. Browse them all at
`/kit`, which is the reference and the test — there is no page-specific styling
in it, so a block that looks wrong there is wrong.

**Templates** — `TitleSlide` `SectionSlide` `AgendaSlide` `StatementSlide`
`ClosingSlide` (these live in `src/components/Layouts.tsx`, since they compose a
whole `Slide`)

**Type & marks** — `Headline` `Subline` `Eyebrow` `Hl` `SectionHeading`
`EstoLogo` `WayfinderPin` `DottedRule` `IdeasThatTravel` `Button`

**Imagery** — `ArcFrame` `Overlay` `Photo` `PhotoGrid` `SplitMedia`
`FullBleedStatement` `PhotoPlaceholder`

**Content** — `StatBand` `BigNumber` `BigStat` `StatTiles` `FeatureCards`
`IdeaList` `ProcessSteps` `MilestoneTimeline` `CalloutRows` `ContentsList`
`ComparisonTable` `DataTable` `PullQuote` `Callout` `PlainList` `SearchLines`
`Sticker` `SpeakerGrid` `Presenter`

**Diagrams** — the ones built for this talk, each because a sentence couldn't do
the job: `Radial` (a centre and the surfaces around it — arrows in for scattered
discovery, arrows out for the source that feeds them), `FanOut` (one prompt
shattering into the searches the model actually ran), `Rings` (control as a
radius), `Loop` (perception steering retrieval, and the return arc that makes it
a trap), `BigCompare` (1.4% against 29.1%), `Pipeline`, `Stack`, `Versus`.

**Charts** — `BarChart` `ColumnChart` `Donut` `MetricCards`. Built from CSS boxes
and one SVG ring rather than a charting library, so every colour stays a brand
token.

**Interactive** — `Accordion` `Tabs`. The reason this is a digital deck and not
a PDF: detail that is there when someone asks for it. Use it for appendix
material, never to hide the argument.

## Photography

The brand guide is specific: energetic, diverse, forward-looking, with local
flavour that does not lean on the Philadelphia skyline; no stale stock, no old
ESTO logos, no dead white space.

Two placeholder photographs are in `public/esto/photos/`, both taken from the
client's own PowerPoint template. They are skyline shots, which the guide
discourages — they are stand-ins for the demo, not choices.

A slide with no photograph renders `PhotoPlaceholder`, which says so loudly. That
is deliberate. Filling an unbriefed slot with a generic stock photo is the exact
failure the guide warns against, and a loud gap is easier to brief than a quiet
wrong answer.

## PDF export

Print → Save as PDF. The print stylesheet sets a 16:9 landscape page, forces
brand colours to render, and puts one slide per page. Entrance animations switch
themselves off for the print, so nothing is captured half-faded.

## Ownership

ESTO 2026 branding, the logo and the photography are the property of U.S. Travel
Association. `assets-source/` holds the originals they supplied. This repo
implements their brand guide for one presentation; it is not an official U.S.
Travel asset and should not be circulated as one.
