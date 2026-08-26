# Beyond Search — working notes

David's ESTO 2026 session, in U.S. Travel's ESTO brand, plus the public write-up
of it. React 19 + Vite + Tailwind, no back end.

**Two houses, one repo.** The deck is U.S. Travel's brand. The website at `/` is
MMGY's, and it is where the research is published (esto.mmgyhorizon.ai). MMGY
orange is legal on the site and illegal on a slide — see the colour rules below.

| Route | What |
|---|---|
| `/` | The written version. The public front door. |
| `/downloads` | The research as a markdown file, and why it exists. |
| `/deck` | The talk as presented. `?mode=scroll` to send it, `?templates=1` for the layout appendix, `?still=1` to freeze the builds. |
| `/kit` | The style library. |

**The copy is not ours.** It comes from the wireframe document and David has
signed it off. Layout, diagrams, colour and build order are ours to decide;
words are not. If a slide needs different words, ask.

Read `README.md` first — it covers what this is, how the canvas works and how to
write a slide. This file covers *how to work in it*.

## Commands

```bash
npm run dev        # http://localhost:5178
npm run typecheck  # tsc -b, fast feedback
npm run build      # tsc -b && vite build — must pass before anything ships
```

## Layout

| Path | What |
|---|---|
| `tailwind.config.js` | The brand tokens. The only place a hex value may appear. |
| `src/deck/content.tsx` | **The deck.** Plain data — one object per slide. |
| `SPEAKER-NOTES.md` | What David says, keyed by slide number. Move it when a slide moves. |
| `src/deck/types.ts` | The slide kinds. Adding a kind starts here. |
| `src/deck/panels.tsx` | The panel vocabulary — what goes in a column. |
| `src/deck/render.tsx` | Data → slides. One arm per kind; per-kind defaults live here. |
| `src/deck/archive.tsx` | The layout appendix. **Never delete.** Off the public deck; reachable at `/deck?templates=1`. |
| `src/pages/Site.tsx` | **The website.** The talk, rewritten for reading. |
| `src/site/Layout.tsx` | The site's chrome — header, nav, footer, `Split`, `ArcHero`, `ContactCard`. |
| `src/pages/Downloads.tsx` | The download page and the email gate. |
| `src/site/emailCapture.ts` | The gate's one config value. See `docs/email-capture-setup.md`. |
| `public/beyond-search-data.md` | **The dataset.** Hand-written, not generated — keep it in step with `content.tsx` by hand. |
| `src/components/kit/MmgyLogo.tsx` | The agency mark. Mono on the deck, brand orange on the site. |
| `index.html` | Meta, OG tags and the `noscript` floor. |
| `vercel.json` · `public/_redirects` | SPA rewrites, so `/deck` survives a hard refresh. |
| `src/components/kit/build.ts` | Click-through builds. Read this before adding one. |
| `src/components/kit/Diagrams.tsx` | Radial, FanOut, Rings, Loop, BigCompare, Pipeline, Stack, Versus. |
| `src/components/kit/Panels.tsx` | Callout, PlainList, DataTable, SearchLines, Sticker, tiles. |
| `src/components/kit/ModelMarks.tsx` | The AI products as logos. Monochrome, always — see below. |
| `src/components/kit/ModelRates.tsx` | Mark + name + how often that model actually retrieves. |
| `src/components/Slide.tsx` | The 1600 × 900 canvas, the gutter and the footer chrome. |
| `src/components/Stage.tsx` | Present / scroll modes, keyboard nav, the scaling. |
| `src/components/Layouts.tsx` | Whole-slide templates (title, section, agenda, statement, closing). |
| `src/components/kit/` | The block library. `index.ts` is the barrel. |
| `src/components/kit/theme.ts` | Surfaces. The colour rules are encoded here. |
| `src/pages/Kit.tsx` | The style library at `/kit`. |
| `assets-source/` | The client's originals — brand guide PDF, PowerPoint template, logo SVG. |

## Conventions

- **The deck is data.** A new slide is an object in `content.tsx`, never new
  JSX. If a slide needs a shape the kinds cannot express, add a kind and its
  render arm — do not inline layout into the content file. `custom` is the
  escape hatch and every use of it is a slide that cannot be restyled from the
  tokens alone; keep it rare.
- **No hex values outside `tailwind.config.js`.** Six colours, two typefaces.
  An off-palette colour in a component is a bug.
- **Blocks are pure content.** No slide chrome, always take a `surface` prop,
  animate in on mount. New blocks get exported from `kit/index.ts` and added to
  `/kit`.
- **Never pick an accent colour by eye.** Ask `tone(surface)`. It already knows
  that coral is illegal on white and Sky Blue is illegal on coral. Four inks,
  and they are not interchangeable: `accent` is type *in* the accent colour,
  `accentBg` is a block *of* it, `accentText` is the ink that reads **on** that
  block, and `invertBg` / `invertText` are the conclusion panel. Writing
  `text-esto-white` next to `accentBg` is a bug — on a Capitol or Navy slide the
  accent is Sky Blue, and white on Sky Blue is about 2:1.
- **MMGY orange never touches a slide.** `#F8340D` lives outside the `esto`
  scale in `tailwind.config.js` precisely so `tone()` can never reach it. It is
  a few degrees from ESTO's coral (#E64A34) and Liberty Red (#C02A22); side by
  side they read as one colour printed badly rather than two brands. On the deck
  the agency mark is drawn monochrome in the slide's ink and captioned "Research
  by" — a credit, not a second logo. On the website it is the real thing.
- **Contrast is measured, not eyeballed — and the site is stricter than the
  deck.** A projected slide only needs 3:1 for 18pt+ text; a website needs 4.5:1
  for anything under 24px, which is every caption, eyebrow and button label. Two
  consequences are baked in. `tone().faint` was raised from /55 to /70, which
  clears AA everywhere and barely shows on the deck. And `mmgy.ink` (#D62B08)
  exists because white on true MMGY orange is 3.83:1 in both directions — the
  logo keeps the real orange, every button fill and every line of orange text
  uses the darker one. An audit script lives in the session notes; re-run it
  after any colour change, and composite the alpha or the numbers lie.
- **The site is two columns by default, not one.** A long run of single-column
  prose with a figure dropped in every so often reads as a transcript, and the
  argument stops being visible in the layout. `Split` is the page's workhorse —
  evidence one side, the reading of it on the other, alternating with `flip`.
  Reach for `Prose` only for the connective passages between them.
- **The download gate is soft, and that is the decision.** The file stays at a
  public URL because the research is about being machine-readable and a hard
  gate would hide it from the exact crawlers the study is about. The form
  captures the people happy to be captured; the download never depends on the
  POST succeeding. `CAPTURE_ENDPOINT` empty means nothing is stored — it warns
  loudly in the console rather than failing silently, because an empty Sheet
  discovered weeks later is the worst version of this bug.
- **The dataset is hand-written.** `public/beyond-search-data.md` is not
  generated from `content.tsx`, because JSX does not translate to good markdown
  and the file is written for a model to navigate — units, bases and provenance
  on every figure. **Change a number in the deck and you must change it there
  too.** Nothing checks this for you.
- **The site reuses the deck's blocks.** The charts, tables and diagrams on `/`
  are the same components the room saw, keeping their ESTO surfaces. The MMGY
  house is the chrome around them. Do not restyle a block to match the site, and
  do not let the site's orange leak into one.
- **Third-party logos are monochrome.** `ModelMark` draws every AI product in
  `currentColor` and flattens each vendor SVG to one path. Two reasons, and the
  second is the one that bit: six brand colourways would each be off-palette,
  *and* the vendor files ship gradients whose ids go global once inlined, so two
  marks on a slide collide on `lobe-icons-gemini-fill-0` and repaint each other.
- **Builds are computed, never declared.** A slide owns as many clicks as the
  highest `at` in its own data (`slideBuilds` in `render.tsx`). Add a fan-out
  card and the slide gains a click for free. Never hand-write a count.
- Comments here explain *why*, not *what*, and several record a trap that cost
  real time. Match that register — don't strip them.

## Traps

These are all things that have already gone wrong here.

- **Tailwind class order beats attribute order.** `<Photo className="absolute
  inset-0" />` did nothing, because `Photo`'s own wrapper carries `relative` and
  Tailwind emits `.relative` *after* `.absolute`. A component that positions
  another component must wrap it in its own positioned div, not pass a position
  class down.
- **Framer owns `transform` while it animates.** A `motion.div` with an
  `animate` scale (or `y`, or `x`) silently discards a `transform: translate(…)`
  set in `style`. This has now bitten three separate diagrams. Centre things
  with `left` / `top` arithmetic or a Tailwind `-translate-x-1/2` class, never
  with an inline transform — see `ARC_GEOMETRY` in `Media.tsx` and the core
  positioning in `Diagrams.tsx`.
- **One `transition` cannot serve two animations.** A looping seven-second pulse
  and a half-second fade-in on the same element means the fade also takes seven
  seconds, and the label sits ghosted for most of the slide. Split them across
  two nested elements — see `RadialLabel`.
- **`pathLength` and `strokeDasharray` are the same property.** Framer's
  `pathLength` rewrites the dash array, so a dashed connector cannot also draw
  itself on. The dashes are the brand's travel line; they win.
- **Percentage heights collapse inside a flex column.** A bar sized
  `height: 58%` resolves against a parent whose own height comes from its
  content, so it renders at zero. Chart marks are sized in pixels for this
  reason.
- **Percentage padding resolves against *width*, not height.** `pt-[30%]` on
  the 1600-wide canvas is 480px, not 270. The arc layouts use pixels.
- **Colour and layout must not share a `className`.** They did on `DottedRule`,
  so passing a spacing class dropped the accent — and a rule with no colour is
  invisible rather than obviously wrong, which is why nobody noticed.
- **A `fill` callout must wrap its children.** `fill` makes the box a flex
  column, which promotes every child of that column to a flex item — so a
  sentence written as a fragment gets its `<b>` runs pushed onto their own
  lines. `Callout` now wraps content in a single div when filling. The bug hid
  for weeks because the only two `fill` callouts in the deck were plain strings.
- **Content must clear the footer.** `Slide` adds `CHROME_GUTTER` at the bottom
  when the logo and slide number are showing. A block that positions itself
  absolutely has to respect that itself.
- **A split or arc slide has two grounds.** The footer marks land on different
  colours in each corner, so those slides pass `chromeSide` to keep both on the
  half that reads.
- **A component must never invent build steps.** `Pipeline` gave each of its
  boxes `at + i`, but `panelBuilds` only counted the panel's own `at` — so S07
  and S08 reported zero clicks and stranded three boxes off the end of a slide
  that could never reach them. Only the author creates clicks, by writing `at`;
  a component staggers with a transition `delay`. The one exception is `FanOut`,
  where dealing the cards one at a time *is* the slide — and `panelBuilds` knows
  about it explicitly.
- **A presenter clicks the middle of the slide.** The stage used to advance only
  on the outer fifth, so a click in the middle did nothing and the whole build
  system read as broken. Click anywhere goes forward; the left eighth goes back.
- **A debug flag must never persist.** `?still=1` turns every build off, and the
  mode effect in `Deck.tsx` was carrying it through every URL rewrite — so a link
  copied mid-screenshot disabled the builds permanently, and a deck with no
  builds looks exactly like a deck whose builds are broken. It is now stripped
  from the URL on mount and shows a `STILL` badge in the bar while it is on.
- **The hash was write-only.** The slide number was published to the URL but only
  read at mount, so editing `#12` or following a link into an open deck did
  nothing. `Stage` now listens for `hashchange`, with an `ignoreHash` ref so its
  own writes do not bounce back.

## Verifying changes

Visual work is checked in the browser, not asserted. `.claude/launch.json`
defines the `esto` dev server; start it, then check `/kit` for library changes
and `/` for the deck. Flip a specimen through its surfaces — a block that only
works on white is not finished.

Add `?still=1` when capturing screenshots. Entrance animations are driven by
`requestAnimationFrame`, which a backgrounded tab throttles, so a freshly
mounted slide can sit at opacity zero until the tab is foregrounded again — a
blank screenshot is usually that, not a broken block. Confirm with
`getComputedStyle` before chasing it.

## Open

Tracked in full at the bottom of `SPEAKER-NOTES.md`. The short version:

- **The site is client-rendered, and the research says not to be.** A crawler
  that does not execute JavaScript gets an empty `<div id="root">` — the exact
  failure the deck warns about on S08. `index.html` carries a `noscript` summary
  with the headline numbers as a floor, but the real fix is prerendering `/` and
  `/deck` to static HTML at build time. Worth doing before the page is promoted.

- **Scan-test the S35 QR** on a phone before the show. It was cropped out of a
  LinkedIn share card and squared up with a quiet zone; the code itself is
  untouched, but nobody has pointed a camera at it yet.
- **The sources slide.** The per-slide micro-type was removed; every source line
  is preserved verbatim in `SOURCES` at the top of `content.tsx`, in deck order,
  ready to build one end slide from.
- **Visit Denver** on S19 — confirm it can be named on the zero line.
- **Model cutoffs** on S10 — David's figures, current Aug 2026. Re-check the
  week of the show; the table dates faster than anything else in the deck.
- **Licensed fonts.** Gotham and Citrus Gothic Solid are stand-ins right now
  (Montserrat and Gabarito). See the `@font-face` block in `src/index.css`.
- **Real photography.** David's headshot (S02) and the LinkedIn QR (S35) are
  in. The two Philadelphia images came out of the client's PowerPoint and are
  skyline shots, which the brand guide discourages — placeholders, not choices.
  Every other photo slot renders `PhotoPlaceholder` on purpose.
- **Timing.** 35 slides, and the run of show now ends at 30:05 — S28 added 20
  seconds that were not taken from anywhere. The pre-agreed cuts, in order: fold
  S08 into S22, then fold S16 into S14. S28 is a third and cheaper cut.
