import { Hl } from '../components/kit'
import { archiveSlides } from './archive'
import type { Deck } from './types'

/* ══════════════════════════════════════════════════════════════════════════
   BEYOND SEARCH — ESTO 2026, Philadelphia.
   Tuesday Aug 25, 10:15–11:00 · Franklin 3/4 · 30 min + Q&A.

   The copy in this file is David's and comes from the wireframe document
   (beyond-search-wireframes-v1_1.html). Do not rewrite it. Layout, diagrams,
   colour and build order are ours; the words are not.

   Speaker notes live in SPEAKER-NOTES.md alongside this file, keyed by slide
   number. If a slide moves, move its notes.

   Every number here is real research output from the Centium pack (Aug 2026).
   If a chart needs a value that is not in this file, ask — do not infer one.

   Reading the structure:
     · S01–S06   open — credential, landscape, thesis, the constant, agenda
     · S07–S22   Part 1, under the hood: how AI discovery actually runs
     · S23–S27   Part 2, destination visibility: the metric that replaces traffic
     · S29–S34   Part 3, how we win: rings, ownability, content
     · S35       Q&A
     · S36+      backup — the mode-flip table, then the layout archive

   Builds (click-through reveals) are never declared by hand — a slide owns as
   many clicks as the highest `at` in its own data. See render.tsx.
   ══════════════════════════════════════════════════════════════════════════ */

const PHOTO = {
  skyline: '/esto/photos/philadelphia-skyline-dusk.jpg',
  /** Drop the file here and it appears; until then S02 shows the placeholder. */
  david: '/esto/photos/david-kenworthy.jpg',
} as const

const QR = {
  /** Save the LinkedIn code here and the Q&A slide picks it up. */
  linkedin: '/esto/qr/linkedin-david-kenworthy.png',
} as const

/**
 * The source lines that used to sit in micro-type at the bottom of each slide.
 *
 * Pulled off the slides so the data can breathe; kept here verbatim so nothing
 * is lost when the sources slide gets built. In deck order.
 */
export const SOURCES: string[] = [
  "Industry: DTTT / Semrush AI Visibility Index (126M prompts). External stats — only slide that uses them.",
  "Concept + diagram pattern: Centium, 'Query Fan-Out' (centium.ai/intelligence/query-fan-out). Queries drawn from our DMO corpus.",
  "Centium §3.1",
  "Centium §3.6 — verbatim searches. Alt example: Vancouver food halls, 35 searches, one per market + 'official site'.",
  "Centium §3.2 — intent classifier over 17,272 searches",
  "Centium §3.4",
  "Centium §3.2 recency intent · §3.4 phrase table · §3.6 verbatim examples",
  "Centium §3.5 — matched against each DMO's tracked competitor leaderboard; continents/countries/states excluded",
  "Centium §5.1–5.3. Rival DMO sites out-cite your own site: 7.7% vs 6.0%.",
  "Centium §5.4–5.5 · Beverly Hills 0%→51.8% · Whistler 2%→37% · Fort Myers 0.4%→16.7%",
  "Centium §4.1–4.2 · perception base: 5 DMOs, themes netted, frequency-weighted",
  "Centium §5.1 · cutoffs verified Aug 2026, re-check week of show",
  "Centium §5.6. Grok/Claude citation volumes too thin to report.",
  "Centium §6 depth data · crawlability from MMGY testing, framed as 'go audit your own config'",
  "Centium §7 — all-prompts group",
  "Centium §7 — swim lane spread",
  "Centium §4.2 + fan-out corpus. Perception base: 5 DMOs, stated on slide in small print.",
  "Centium §7 swim-lane spread recast as rings · §5.5 own-site split · §3.5 rival sets · outer ring: one of hundreds, ranks run to #436",
  "Centium §8 — recommendation factors",
  "Centium §6",
  "Centium §3.2–3.3, §6 · why-whistler and history-of-west-hollywood both in top-cited pages",
  "Centium §4.1–4.2 · perception base: 5 DMOs",
]

/** Fragments the fan-out cards and search lines pick out in the accent. */
const HUNTED = ['official site', 'site:', '"square feet"', '2024 2025', '2024', '2025', 'reddit']

export const deck: Deck = {
  title: 'Beyond Search — ESTO 2026',
  slides: [
    /* ══ OPEN ═══════════════════════════════════════════════════════════ */

    {
      /* S01 · 0:00 — straight in, no throat-clearing.
         The full title runs to six words, which the brand's headline treatment
         cannot hold at hero scale. Split across the hierarchy instead: the hook
         is the headline, the explanation is the subtitle. Nothing is cut. */
      kind: 'title',
      section: 'Open',
      title: (
        <>
          Beyond <Hl>search</Hl>
        </>
      ),
      subtitle: 'Rethinking Destination Discoverability',
      meta: [
        'David Kenworthy · Vice President, Product & Innovation · MMGY',
        "U.S. Travel's ESTO 2026 · Philadelphia",
      ],
      photo: PHOTO.skyline,
    },

    {
      /* S02 · 0:00–1:30 — the credential is the evidence, so the four counts
         get equal weight with the name. Photo left, everything else right. */
      kind: 'twoCol',
      section: 'Open',
      surface: 'white',
      ratio: [0.62, 1],
      align: 'center',
      left: {
        kind: 'photo',
        src: PHOTO.david,
        height: 560,
        corners: 'rounded',
        duotone: 'none',
        alt: 'David Kenworthy, VP Product & Innovation, MMGY',
      },
      right: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'heading',
            eyebrow: 'Why listen to me?',
            title: 'David Kenworthy',
            sub: 'VP, Product & Innovation, MMGY. I build the digital platforms destinations run on.',
          },
          // "I'm in the trenches" was cut, but the rhythm it set up was right —
          // the name, a beat, then the numbers. The spacer keeps that beat.
          { kind: 'spacer', height: 66 },
          {
            kind: 'tiles',
            tiles: [
              { value: '22', label: 'DMOs measured in the research behind this session' },
              { value: '~11,000', label: 'AI model responses analyzed' },
            ],
          },
          {
            kind: 'tiles',
            tiles: [
              { value: '24,878', label: 'citations traced to source' },
              { value: '17,272', label: 'bot searches captured, verbatim' },
            ],
          },
        ],
      },
    },

    {
      /* S03 · 1:30–3:15 — the traveler at the centre with every surface
         pointing IN at them: attention scattered, nothing under our control.
         The same picture reverses on S04, which is the whole argument.
         The AI node steps up while the others step down, on a loop. */
      kind: 'twoCol',
      section: 'Landscape',
      surface: 'navy',
      eyebrow: 'The evolving landscape',
      title: 'Discovery scattered. Data commoditized.',
      ratio: [1.25, 0.75],
      left: {
        kind: 'radial',
        arrows: 'in',
        pulse: true,
        width: 780,
        height: 470,
        center: { label: 'Traveler' },
        nodes: [
          { label: 'AI assistants', emphasis: true },
          { label: 'Social' },
          { label: 'Creators' },
          { label: 'Website' },
          { label: 'Maps' },
          { label: 'Search' },
        ],
      },
      right: {
        kind: 'tiles',
        direction: 'column',
        tiles: [
          { value: '40%', label: 'of travelers globally already plan trips with AI tools' },
          { value: '#1', label: 'travel & hospitality is the top industry category for ChatGPT queries' },
          { value: '+2,215%', label: 'growth in AI referral traffic to travel sites, Oct 2024 – May 2026' },
        ],
      },
    },

    {
      /* S04 · 3:15–4:15 — the thesis. Same diagram as S03, centre swapped and
         arrows reversed: you are no longer one of the surfaces being sampled,
         you are the source they all draw from. Returns as the conclusion on S31. */
      kind: 'twoCol',
      section: 'Thesis',
      surface: 'capitol',
      eyebrow: 'Destination intelligence',
      title: (
        <>
          The website stops being the destination.
          <br />
          It becomes the <Hl>source</Hl>.
        </>
      ),
      ratio: [1, 0.72],
      align: 'center',
      left: {
        kind: 'radial',
        arrows: 'out',
        width: 720,
        height: 470,
        coreSize: 176,
        center: { label: 'Destination intelligence', sub: 'the website, rebuilt as a system of record' },
        nodes: [
          { label: 'Search engines' },
          { label: 'PR & earned' },
          { label: 'Partners & OTAs' },
          { label: 'Social & creators' },
          { label: 'Paid media' },
          { label: 'LLMs / AI answers' },
        ],
      },
      // The diagram is the claim being drawn; the sentence is what it means.
      // Letting the room read the picture first, then landing the words on a
      // click, is the difference between showing a thesis and asserting one.
      //
      // Two boxes, two clicks: the first is the defensive half of the thesis
      // (stop chasing the click), the second the offensive half (the thing
      // only you can build). Landing them together would let the room read the
      // second while David is still saying the first, and the turn is the
      // point. Only the second is `invert` — one conclusion per slide.
      right: {
        kind: 'callouts',
        items: [
          {
            at: 1,
            size: 'lg',
            text: 'We stop competing for the click and start supplying the answer. Authority is reclaimed by becoming the trusted source of truth for the destination — for humans and for machines.',
          },
          {
            at: 2,
            variant: 'invert',
            size: 'lg',
            text: 'The website also becomes the experience — providing things to users that many of these other mediums cannot.',
          },
        ],
      },
    },

    {
      /* S05 · 4:15–4:45 — the reassurance beat that pays off S04's anxiety
         question. Numbered, because these are the three objectives the room is
         meant to be able to count back, not three examples of a mood. The
         "what changes" line is pushed to the floor so the objectives hold the
         middle of the slide and the turn lands last. */
      kind: 'oneCol',
      section: 'The constant',
      surface: 'mist',
      align: 'stretch',
      eyebrow: 'Before anyone panics',
      title: "Our goals haven't changed.",
      body: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'tiles',
            tiles: [
              {
                num: '01',
                value: 'Make our destinations better',
                wordy: true,
                label: 'champion the place, its people and its stories',
              },
              {
                num: '02',
                value: 'Grow the visitor economy',
                wordy: true,
                label: 'drive economic impact, jobs and investment',
              },
              {
                num: '03',
                value: 'Tourism done responsibly',
                wordy: true,
                label: 'balance growth with residents, place and long-term health',
              },
            ],
          },
          { kind: 'spacer', grow: true },
          {
            kind: 'callouts',
            items: [
              {
                variant: 'invert',
                size: 'lg',
                text: (
                  <>
                    What changes is the <b>how</b>: the surfaces travelers discover us on, and the services we
                    build to meet them there. New tools, same job.
                  </>
                ),
              },
            ],
          },
        ],
      },
    },

    {
      /* S06 · 4:45–5:00 — roadmap. The three card titles are the three section
         dividers, so the deck's skeleton is visible up front. 15 seconds. */
      kind: 'cards',
      section: 'Agenda',
      surface: 'white',
      eyebrow: 'Today, in three parts',
      title: 'What we will cover',
      columns: 3,
      cards: [
        {
          kicker: 'Part 1',
          title: 'How does it work?',
          body: 'Under the hood of AI discovery — fan-out, citations, the sources the models actually read.',
        },
        {
          kicker: 'Part 2',
          title: 'How do we measure success?',
          body: 'Destination visibility — the baseline, the swim lanes, and the metrics that replace traffic.',
        },
        {
          kicker: 'Part 3',
          title: 'How do we win?',
          body: "Ownability, the visibility rings, and the content machines can't get anywhere else.",
        },
      ],
    },

    /* ══ PART 1 · UNDER THE HOOD ════════════════════════════════════════ */

    {
      /* S07 · 5:00 — the four-step pipeline is the section map. It is the spine
         every slide in this part hangs off. */
      kind: 'part',
      section: 'Under the hood',
      surface: 'capitol',
      label: 'Part 1 of 3',
      title: 'Under the hood',
      sub: "What actually happens in the seconds between a traveler's question and the model's answer.",
      foot: {
        kind: 'pipeline',
        numbered: true,
        steps: [
          { label: 'One question' },
          { label: 'Many searches' },
          { label: 'Sources read' },
          { label: 'One answer' },
        ],
      },
    },

    {
      /* S08 · 5:00–6:00 — the plumbing, split down the middle: the checklist
         on the left, the route the bot walks on the right. The two callouts
         that used to sit here are gone — the list says "these are the basics"
         more plainly than a box claiming it does, and the "we go deeper next"
         promise is now carried by S09's question. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'mist',
      eyebrow: 'The mechanics still matter',
      title: 'How a bot physically reads your website',
      ratio: [1, 0.78],
      align: 'top',
      left: {
        kind: 'list',
        numbered: true,
        size: 'sm',
        items: [
          <>
            <b>robots.txt</b> — the doorman: which bots may enter, and where
          </>,
          <>
            <b>llms.txt</b> — a menu for AI crawlers (honest note: most models still ignore it)
          </>,
          <>
            <b>Schema &amp; HTML markup</b> — machine labels on your facts: events, hours, places, FAQs
          </>,
          <>
            <b>Server-side rendering</b> — if it only exists after JavaScript runs, many bots never see it
          </>,
          <>
            <b>XML sitemap</b> — the full index of what exists, so nothing is found by luck alone
          </>,
          <>
            <b>Core Web Vitals</b> — a page too slow to fetch is a page that does not get read
          </>,
          <>
            <b>Accessibility</b> — clean structure and real alt text are machine-readable twice over
          </>,
        ],
      },
      // Vertical, because the right-hand column is 700-odd pixels wide and the
      // horizontal pipeline would squeeze five steps into two words each. Down
      // the page the route also reads as a descent, which is what it is.
      right: {
        kind: 'pipeline',
        direction: 'vertical',
        size: 'sm',
        steps: [
          { label: 'Bot arrives' },
          { label: 'Checks the door', sub: 'robots.txt · llms.txt' },
          { label: 'Fetches the page', sub: 'HTML — often without running JS' },
          { label: 'Reads the labels', sub: 'headings · schema · facts' },
          { label: 'Uses or cites' },
        ],
      },
    },

    {
      /* S09 · 6:00–7:15 — the 60-second refresher. Two equal panels because the
         two memories are genuinely equal; the invert bar underneath is where
         the session departs from every other one this week. */
      kind: 'oneCol',
      section: 'Under the hood',
      surface: 'white',
      eyebrow: 'The 60-second refresher',
      title: 'Every model has two ways of knowing you.',
      body: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            // Trimmed to one sentence each and given real height. Two cards this
            // size are a diagram of "there are two of these", and the shape only
            // reads if they are big and the words are few.
            kind: 'row',
            minHeight: 360,
            items: [
              {
                kind: 'callouts',
                fill: true,
                items: [
                  {
                    title: '1 · The knowledge base',
                    size: 'lg',
                    text: "Nearly everything ever published on the internet has been consumed into the model's training.",
                  },
                ],
              },
              {
                kind: 'callouts',
                fill: true,
                items: [
                  {
                    title: '2 · Live search',
                    size: 'lg',
                    text: 'When the bot needs a current answer, it goes out and searches the internet — just like we would.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'callouts',
            items: [
              {
                variant: 'invert',
                text: 'A question this leaves me asking is: how do these bots choose which base to use? And how does that influence the way that they search?',
              },
            ],
          },
        ],
      },
    },

    {
      /* S10 · 7:15–8:15 — pays off S09's question ("which base do they use?")
         with our own measured number, then answers the obvious follow-up: it
         depends entirely on which one you asked.

         The old five-model-run callout and the two-programs conclusion are
         gone. The per-model rows do the first one's job better — "two of five"
         was an average standing in for a spread that runs from never to
         always, and the spread is the finding.

         The published rates disagree wildly (Nectiv 31% of prompts, Profound
         ~18% of conversations, Semrush 34.5% of queries) because everyone
         measures a different unit. The range is quoted as a range for that
         reason; do not let it harden into a single number. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'mist',
      eyebrow: "The answers you can't reach this quarter",
      title: 'A third of the answers never read the live web at all.',
      ratio: [0.62, 1],
      left: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'bigStat',
            value: 36.3,
            suffix: '%',
            decimals: 1,
            label: (
              <>
                of model responses were written with <b>no live retrieval</b> — composed entirely from training
                memory
              </>
            ),
            note: 'range 16.7%–40% per DMO',
          },
          { kind: 'spacer', grow: true },
          {
            kind: 'callouts',
            items: [
              {
                variant: 'invert',
                text: (
                  <>
                    For most brand-perception prompts, the answer was baked in at training time. The window to
                    influence it is <b>between knowledge cutoffs</b>, not between crawls.
                  </>
                ),
              },
            ],
          },
        ],
      },
      right: {
        kind: 'group',
        gap: 'md',
        items: [
          // Rates, not a ranking. Perplexity and AI Overviews retrieve by
          // construction; the others decide. That difference in kind is the
          // reason the column holds words as often as numbers.
          {
            kind: 'modelRates',
            title: 'How often each one actually goes and looks',
            rows: [
              {
                mark: 'perplexity',
                name: 'Perplexity',
                rate: 'Every query',
                note: 'retrieval is the product — there is no trigger rate to measure',
              },
              {
                mark: 'google',
                name: 'AI Overviews',
                rate: 'Always',
                note: 'grounded whenever it appears — and it appears on ~13% of searches',
              },
              {
                mark: 'chatgpt',
                name: 'ChatGPT',
                rate: '18–35%',
                highlight: true,
                note: 'intent decides: ~59% on local questions, ~19% on "what is"',
              },
              {
                mark: 'gemini',
                name: 'Gemini',
                rate: 'Contextual',
                note: 'somewhere in the middle; leans on memory unless freshness is demanded',
              },
              {
                mark: 'claude',
                name: 'Claude',
                rate: 'Rarely',
                note: 'internal knowledge first — searches when the query forces it',
              },
            ],
          },
          {
            kind: 'table',
            size: 'sm',
            // Months are abbreviated to match the deck's other date columns and
            // to keep the cutoff column from wrapping; the days are David's and
            // are kept exactly. Ordered by vendor, not by date, so the pair of
            // GPT rows reads as one family. GPT-5.5 is highlighted because it
            // is the furthest back — the row that carries "what has changed in
            // your destination since then?".
            columns: ['Frozen worldview examples', 'Knowledge cutoff'],
            numeric: [1],
            rows: [
              { cells: ['GPT-5.6 (Sol, Terra, Luna)', 'Feb 16, 2026'] },
              { cells: ['GPT-5.5', 'Dec 1, 2025'], highlight: true },
              { cells: ['Claude Sonnet 5', 'Jan 31, 2026'] },
              { cells: ['Claude Fable 5 / Opus 4.8', 'Jan 2026'] },
            ],
          },
        ],
      },
    },

    {
      /* S11 · 8:15–9:15 — fan-out as a concept. Five cards deal left to right,
         one per click, each captioned with what it is reaching for: the intent
         is the finding, not the strings. S12 is volume; S13 is the live run. */
      kind: 'oneCol',
      section: 'Under the hood',
      surface: 'white',
      eyebrow: 'Query fan-out',
      title: "The model doesn't search what you typed.",
      body: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            kind: 'fanOut',
            prompt: 'Where should we hold our next big convention — somewhere mid-size and affordable?',
            promptCaption: "The traveler's prompt · one sentence",
            highlight: HUNTED,
            tiers: [
              [
                { text: 'top convention cities 2025 rankings', hunts: 'hunts a ranking' },
                { text: 'Cvent Top 50 Meeting Destinations', hunts: 'hunts a named publication' },
                { text: 'convention center "square feet" 2024', hunts: 'hunts a hard fact + a year' },
                { text: 'visit [city] meeting planners official site', hunts: 'hunts the official source' },
                { text: '[city] convention reviews reddit', hunts: 'hunts community opinion' },
              ],
            ],
          },
          {
            kind: 'callouts',
            at: 6,
            items: [
              {
                text: (
                  <>
                    One prompt becomes a spread of searches reaching for{' '}
                    <b>
                      rankings, named publications, hard facts, the current year, official sources, and community
                      discussion
                    </b>{' '}
                    — all at once, in seconds. Each search finds its own sources. The answer is assembled from all
                    of them.
                  </>
                ),
              },
            ],
          },
        ],
      },
    },

    {
      /* S12 · 9:15–10:15 — two clicks, not one. The 10.6 lands and holds; the
         model comparison arrives only after the room has sat with it. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'navy',
      eyebrow: 'Step 2 — fan out',
      title: 'One question is never one search.',
      ratio: [0.72, 1],
      left: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'bigStat',
            value: 10.6,
            decimals: 1,
            label: 'searches run per destination question',
            note: '17,272 searches · 1,628 prompts · 14 DMOs',
          },
          {
            kind: 'callouts',
            items: [
              {
                text: '100% of destination questions triggered at least one live search. Not one went unsearched.',
              },
            ],
          },
        ],
      },
      right: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'bars',
            at: 1,
            title: 'Two retrieval philosophies',
            data: [
              { label: 'ChatGPT — searches per prompt', value: 9.13, display: '9.13', emphasis: true },
              { label: 'Gemini — searches per prompt', value: 3.71, display: '3.71' },
            ],
          },
          {
            kind: 'table',
            at: 1,
            size: 'sm',
            columns: ['Range across DMOs', 'searches/prompt'],
            numeric: [1],
            rows: [
              { cells: ['San Diego (lowest)', '5.31'] },
              { cells: ['Visit Fort Myers (highest)', '18.85'], highlight: true },
            ],
          },
        ],
      },
    },

    {
      /* S13 · 10:15–11:45 — the live run, dealt one card per click in the order
         the model actually ran them. `site:` operators and "official site" are
         picked out in every card because that is the pattern being named:
         shortlist from rankings → verify with facts → confirm at the source. */
      kind: 'oneCol',
      section: 'Under the hood',
      surface: 'white',
      eyebrow: 'Watch one answer get built · Explore St. Louis run',
      title: '18 searches, in the order they happened.',
      body: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            kind: 'fanOut',
            prompt: 'Top meeting & event destinations for large conventions',
            promptCaption: 'Click 0 · the original conversation',
            highlight: HUNTED,
            more: '+11 more',
            tiers: [
              [
                {
                  step: 'Click 1',
                  text: 'top convention cities 2025 Las Vegas Orlando Chicago Atlanta rankings',
                  hunts: 'builds a shortlist from rankings',
                },
                {
                  step: 'Click 2',
                  text: 'Cvent Top Meeting Destinations 2025 "Top 50"',
                  hunts: "checks the industry's list",
                },
                {
                  step: 'Click 3',
                  text: 'Las Vegas Convention Center size "square feet" 2024',
                  hunts: 'verifies a hard fact',
                },
              ],
              [
                {
                  step: 'Click 4',
                  text: 'Visit Las Vegas "meeting planners" site:visitlasvegas.com',
                  hunts: 'goes to the official source',
                },
                {
                  step: 'Click 5',
                  text: 'Georgia World Congress Center official site "exhibit space"',
                  hunts: 'rival #2, official site',
                },
                {
                  step: 'Click 6',
                  text: 'San Diego Convention Center "square feet" "Visit San Diego"',
                  hunts: 'rival #3, official site',
                },
                {
                  step: 'Click 7',
                  text: 'Colorado Convention Center Denver "square feet" 2025',
                  hunts: 'rival #4 … +11 more',
                },
              ],
            ],
          },
          {
            kind: 'callouts',
            at: 8,
            items: [
              {
                variant: 'invert',
                text: "Shortlist from rankings → verify with hard facts → confirm at the official source. Six rival convention centers checked, square footage hunted on each city's own tourism site. The destinations with a clean, findable facilities page won this answer before it was written.",
              },
            ],
          },
        ],
      },
    },

    {
      /* S14 · 11:45–12:30 — zoom out from one answer to all 17,272 searches.
         Narration is the top bar and the bottom bar only; the middle is there
         so the shape is honest, not so it gets read out. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'mist',
      eyebrow: 'What the searches are hunting',
      title: "The model's first move: find someone else's list.",
      ratio: [1, 0.55],
      left: {
        kind: 'bars',
        suffix: '%',
        title: '% of destination questions producing each search intent',
        data: [
          { label: 'Ranking (best, top, leading)', value: 85.2, emphasis: true },
          { label: 'Official / authority source', value: 36.3 },
          { label: 'Recency (year, latest, current)', value: 34.5 },
          { label: 'Branded (names a destination)', value: 30.8 },
          { label: 'Proof / awards / rankings', value: 28.7 },
          { label: 'Guides (how to, tips)', value: 23.2 },
          { label: 'Reviews', value: 8.3 },
          { label: 'Scrutiny (problems, worth it?)', value: 0.9 },
        ],
      },
      right: {
        kind: 'callouts',
        items: [
          {
            text: (
              <>
                <b>85% of destination questions</b> produce at least one "best of" search. Third-party lists are the
                model's shortlisting machine.
              </>
            ),
          },
          {
            text: (
              <>
                Note scrutiny at the bottom: <b>0.9%</b>. In category mode, AI treats destinations with almost no
                suspicion. Hold that thought — it flips in a few slides.
              </>
            ),
          },
        ],
      },
    },

    {
      /* S15 · 12:30–13:30 — the demand side. Pairs with S19 as demand/supply,
         which is why the tension is left hanging rather than answered here.

         Top five, not six. "travel leisure" ranked fourth on 528 occurrences
         and is a publication name that survived the place-name strip — an
         artefact of counting two-word strings, not a thing travelers ask for.
         Leaving it in invited the one question that derails the slide. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'navy',
      eyebrow: "Strip out the place names. Count what's left.",
      title: (
        <>
          The #1 phrase in 17,272 bot searches:
          <br />
          <Hl>"official site"</Hl>
        </>
      ),
      ratio: [1, 0.85],
      left: {
        kind: 'table',
        columns: ['#', 'Two-word phrase', 'Occurrences'],
        numeric: [2],
        rows: [
          { cells: ['1', 'official site', '1,115'], highlight: true },
          { cells: ['2', 'national park', '689'] },
          { cells: ['3', 'ski resorts', '597'] },
          { cells: ['4', 'convention center', '469'] },
          { cells: ['5', 'family friendly', '428'] },
        ],
      },
      right: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            kind: 'tiles',
            direction: 'column',
            tiles: [
              {
                value: '36.3%',
                label: 'of destination questions trigger at least one hunt for an official source',
              },
              { value: '12.9%', label: 'of ALL fan-out searches are reaching for one' },
            ],
          },
          {
            kind: 'callouts',
            items: [
              {
                variant: 'invert',
                text: 'The machines are asking for you by name. The demand for an authoritative source is real, measured, and enormous. The question is whether the supply shows up.',
              },
            ],
          },
        ],
      },
    },

    {
      /* S16 · 13:30–14:15 — the cheapest fix in the talk. The verbatim lines are
         monospace with the years picked out, so the room sees the model typing
         a date rather than being told that it does.
         CUT CANDIDATE if timing runs over: folds into S14 as a callout. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'white',
      eyebrow: 'New finding — worth its own moment',
      title: 'The bots check the date.',
      ratio: [1, 0.7],
      left: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'tiles',
            tiles: [
              {
                value: '34.5%',
                label:
                  'of destination questions trigger at least one recency search — a named year, "latest," "current"',
              },
              {
                value: '#7',
                label: '"2024 2025" is the 7th most common phrase in the entire corpus — 390 occurrences',
              },
            ],
          },
          {
            kind: 'searches',
            highlight: HUNTED,
            lines: [
              'Richmond Night Market official site "Richmond Night Market" 2024 2025',
              'Las Vegas Convention Center size "square feet" 2024',
              'Colorado Convention Center Denver "square feet" 2025',
            ],
          },
        ],
      },
      right: {
        kind: 'callouts',
        items: [
          {
            text: "The models append years to their own searches. They are actively filtering for current information — and an undated page can't prove it's current.",
          },
          {
            variant: 'invert',
            text: 'Stale loses silently. Date your pages. Refresh the seasonal ones. Keep "current" pages actually current.',
          },
        ],
      },
    },

    {
      /* S17 · 14:15–15:00 — plants curiosity about their own rival set. The
         "who the model checked" column is the slide; the percentages are just
         permission to believe it. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'mist',
      eyebrow: "The comparison you didn't sign up for",
      title: 'The model comparison-shops your rivals. Every time.',
      ratio: [0.6, 1.4],
      left: {
        kind: 'tiles',
        direction: 'column',
        tiles: [
          { value: '43.5%', label: 'of fan-out searches name a rival destination' },
          { value: '7.4', label: 'distinct rivals searched per question, when it happens (67.6% of prompts)' },
        ],
      },
      right: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            kind: 'table',
            size: 'sm',
            columns: ['DMO', 'Searches naming a rival', 'Who the model checked'],
            numeric: [1],
            rows: [
              { cells: ['Love Beverly Hills', '66.9%', 'Paris, Tokyo, London, Maldives'], highlight: true },
              { cells: ['Visit KC', '65.6%', 'Chicago, Minneapolis, St. Louis'] },
              { cells: ['Revelstoke', '63.7%', 'Whistler, Banff, Jackson Hole, Chamonix'] },
              { cells: ['Visit Fort Myers', '49.0%', 'Key West, Miami, Naples, Orlando'] },
              { cells: ['Explore Asheville', '36.6%', 'Paris, Tokyo, New Orleans, Aspen'], highlight: true },
            ],
          },
          {
            kind: 'callouts',
            items: [
              {
                text: "Asheville is being weighed against Paris and Tokyo. Beverly Hills against the Maldives. The model doesn't think in DMO categories — it thinks in traveler intent.",
              },
            ],
          },
        ],
      },
    },

    {
      /* S18 · 15:00–16:15 — two gut punches in order: half the evidence is small
         independent publishers, and rivals' sites out-cite yours. The DMO bar is
         deliberately not emphasised — it is the small one, and making it loud
         would undercut the point. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'white',
      eyebrow: 'Step 3 — sources read · 24,878 citations traced',
      title: 'Who AI actually reads before it answers',
      ratio: [1, 0.58],
      left: {
        kind: 'bars',
        suffix: '%',
        data: [
          { label: 'Independent blogs & creators', value: 54.7, emphasis: true },
          { label: 'Travel & news media', value: 9.7 },
          { label: 'Booking & OTA', value: 8.9 },
          { label: "Other destinations' sites", value: 7.7 },
          { label: 'Your own DMO site', value: 6.0 },
          { label: 'Enthusiast / niche media', value: 5.8 },
          { label: 'Government & public lands', value: 3.3 },
          { label: 'Reference (Wikipedia etc.)', value: 1.1 },
          { label: 'Review platforms', value: 0.2 },
        ],
      },
      right: {
        kind: 'callouts',
        items: [
          {
            text: (
              <>
                No single domain exceeds <b>2.0%</b> of citations. The top 10 domains together: <b>13.1%</b>. 1,748
                distinct domains.
              </>
            ),
          },
          {
            text: (
              <>
                <b>There is no list to buy onto.</b> A media strategy built around five big outlets addresses ~5%
                of the evidence base.
              </>
            ),
          },
          {
            text: 'Individual bloggers (globalgrasshopper.com, travelbabbo.com) get cited across 8–10 destinations — the same portability as Condé Nast Traveler.',
          },
        ],
      },
    },

    {
      /* S19 · 16:15–17:30 — THE slide, and the only one on coral: a colourway
         that appears nowhere else in Part 1, so the fact the rest of the session
         rests on gets a colour of its own. Two builds — say the numbers, then
         stop talking for three seconds before the conclusion lands. */
      kind: 'bigCompare',
      section: 'Under the hood',
      surface: 'coral',
      eyebrow: 'Own-site share of citations · 8 of 8 DMOs, no exceptions',
      before: {
        kicker: 'Before they name you',
        value: 1.4,
        suffix: '%',
        decimals: 1,
        label: 'of category-question citations land on your website',
      },
      after: {
        kicker: 'After they name you',
        value: 29.1,
        suffix: '%',
        decimals: 1,
        label: 'of destination-question citations — the single largest source in the answer',
      },
      factor: '21×',
      callout: (
        <>
          You don't own the discovery stage. You own the confirmation stage. Four DMOs in the set — including
          Visit Denver — were cited <b>zero times</b> on their own site across every category question asked.
        </>
      ),
    },

    {
      /* S20 · 17:30–18:45 — the most useful frame in the session. Not a
         symmetrical comparison: the investigator panel takes the accent rule and
         the heavier weight, because that is the mode that changes what the room
         writes on Monday. The full multiplier table is a backup slide. */
      kind: 'versus',
      section: 'Under the hood',
      surface: 'white',
      eyebrow: 'The most useful frame for a DMO audience',
      title: 'Salesperson → Investigator',
      sub: (
        <>
          The same model behaves like a <b>salesperson</b> when recommending a category — and like an{' '}
          <b>investigator</b> when evaluating a named destination.
        </>
      ),
      left: {
        title: 'The salesperson',
        question: 'Best beach towns in Florida',
        points: [
          'Sells you a shortlist — hunts "best of" lists on 9 in 10 questions',
          'Leans on awards & proof to pick winners',
          <>
            Praises everyone: <b>97% positive</b>, almost incapable of criticism
          </>,
        ],
      },
      right: {
        title: 'The investigator',
        question: 'Is Fort Myers worth it in October?',
        points: [
          <>
            Does due diligence: costs <b>4.5×</b>, logistics <b>3×</b>, complaints <b>47×</b>
          </>,
          <>
            Goes to the official source <b>5.8×</b> more · awards stop mattering (halve)
          </>,
          <>
            Criticism arrives: positivity drops to <b>80%</b>
          </>,
        ],
      },
      callout: (
        <>
          "In category mode AI is almost incapable of criticising a destination. Name the destination and the
          criticism arrives." And the criticism is always cost, crowds, traffic, noise, recovery —{' '}
          <b>answerable with a page nobody has written.</b>
        </>
      ),
    },

    {
      /* S21 · 18:45–19:45 — one budget, two different games. The two rows that
         carry the argument (own site, government) are the highlighted ones. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'white',
      eyebrow: 'Same question, different readers',
      title: 'Every model has a personality.',
      ratio: [1, 0.55],
      left: {
        kind: 'table',
        size: 'sm',
        columns: ['Source type', 'ChatGPT', 'Gemini', 'Perplexity', 'AI Mode'],
        numeric: [1, 2, 3, 4],
        rows: [
          { cells: ['Independent blogs & creators', '36.4%', '59.6%', '55.6%', '53.5%'] },
          { cells: ['Your own DMO site', '13.6%', '6.9%', '3.9%', '10.1%'], highlight: true },
          { cells: ['Government & public lands', '14.8%', '0.5%', '1.5%', '0.3%'], highlight: true },
          { cells: ['Booking & OTA', '2.5%', '8.7%', '11.2%', '8.5%'] },
          { cells: ['Travel & news media', '12.2%', '6.1%', '12.7%', '10.5%'] },
          { cells: ['Distinct URLs drawn from', '742', '1,894', '1,943', '1,162'] },
        ],
        note: 'Different search indexes underneath: Bing behind ChatGPT, Google behind Gemini/AI Mode, Brave behind Claude — three retrieval stacks, three different source profiles.',
      },
      right: {
        kind: 'callouts',
        items: [
          {
            text: (
              <>
                <b>ChatGPT is the official-source model.</b> Picky (742 URLs), authority-biased, cites your site
                3.5× more than Perplexity, and is the only model that meaningfully reads government sources.
              </>
            ),
          },
          {
            text: (
              <>
                <b>Gemini &amp; Perplexity are creator-decided.</b> Broad, blog-heavy, ~1,900 URLs each.
                Third-party content decides those outcomes.
              </>
            ),
          },
          {
            variant: 'invert',
            text: 'Your website can realistically win ChatGPT. Your creator & earned strategy wins Gemini and Perplexity. One budget, two different games.',
          },
        ],
      },
    },

    {
      /* S22 · 19:45–20:30 — SEO moved two levels down. The depth chart is the
         evidence; the plumbing list is S08 with stakes attached. */
      kind: 'twoCol',
      section: 'Under the hood',
      surface: 'mist',
      eyebrow: 'Performance · structure · crawlability',
      title: "SEO isn't dead. It moved two levels down.",
      ratio: [1, 0.8],
      left: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'bars',
            suffix: '%',
            title: 'Where DMO citations land, by page depth',
            data: [
              { label: 'Homepage', value: 5.0 },
              { label: '1 level deep', value: 20.7 },
              { label: '2 levels deep', value: 35.3, emphasis: true },
              { label: '3 levels deep', value: 27.7, emphasis: true },
              { label: '4+ levels deep', value: 11.4 },
            ],
          },
          {
            kind: 'callouts',
            items: [
              {
                text: (
                  <>
                    <b>95% of citations land on an interior page.</b> 74% two or more levels deep. The homepage is
                    not the asset. The article is.
                  </>
                ),
              },
            ],
          },
        ],
      },
      right: {
        kind: 'list',
        title: 'The plumbing from earlier, now with stakes',
        items: [
          <>
            <b>Crawlability</b> — can the bots reach you at all? CDN/WAF settings no marketing team has ever
            audited
          </>,
          <>
            <b>Server-side rendering</b> — LLM crawlers are far less forgiving of client-side JavaScript than
            Google
          </>,
          <>
            <b>Structure</b> — schema, named entities, dates, facts a machine can verify
          </>,
          <>
            <b>Performance</b> — slow pages get partial reads
          </>,
        ],
      },
    },

    /* ══ PART 2 · DESTINATION VISIBILITY ════════════════════════════════ */

    {
      /* S23 · 20:30–21:15 — the sticker frames the whole measurement section
         before any chart appears, and returns on S29 so the same question
         bookends measurement and strategy. */
      kind: 'part',
      section: 'Destination visibility',
      surface: 'capitol',
      label: 'Part 2 of 3',
      title: 'Destination visibility',
      sub: (
        <>
          A metric we've never been able to track before: how you are <b>seen</b> across every surface, and how
          you are <b>perceived</b> inside the models' knowledge.
        </>
      ),
      sticker: 'Are we tracking the destination — or the DMO?',
      foot: {
        kind: 'tiles',
        tiles: [
          { value: 'Share of voice', wordy: true, label: 'how often you appear in the answers' },
          { value: 'Brand perception', wordy: true, label: 'what the models believe you are' },
          { value: 'Human eyeballs', wordy: true, label: 'visibility across LLM, PR, social, paid' },
          { value: 'Bot traffic', wordy: true, label: 'machines reading your site as a source' },
        ],
      },
    },

    {
      /* S24 · 21:15–22:00 — answers "we can't measure success without a
         baseline" with an actual baseline. */
      kind: 'twoCol',
      section: 'Destination visibility',
      surface: 'white',
      eyebrow: 'Share of responses mentioning the destination · 22 DMOs',
      title: 'The baseline exists. Most DMOs have never taken it.',
      ratio: [1, 0.65],
      left: {
        kind: 'bars',
        suffix: '%',
        data: [
          { label: 'Gemini', value: 50.0, emphasis: true },
          { label: 'ChatGPT', value: 41.6 },
          { label: 'Claude*', value: 40.6 },
          { label: 'Grok*', value: 39.9 },
          { label: 'Google AI Mode', value: 30.9 },
          { label: 'Perplexity', value: 30.8 },
        ],
        note: '* Claude and Grok mostly answer from memory — and still match the searching models. Their picture of you is set, influential, and unmoved by this quarter\'s content.',
      },
      right: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            kind: 'tiles',
            direction: 'column',
            tiles: [{ value: '39.9%', label: 'mean visibility across all 22 DMOs, all question categories' }],
          },
          {
            kind: 'callouts',
            items: [
              {
                text: "You can't manage what you've never measured. Every strategy conversation in this deck starts from this number — yours will start from yours.",
              },
            ],
          },
        ],
      },
    },

    {
      /* S25 · 22:00–23:00 — the 60-point spread. This IS the ring drop-off of
         S30 viewed by lane, which is why S30 narrates as "another way to read
         the spread" rather than as new data. */
      kind: 'twoCol',
      section: 'Destination visibility',
      surface: 'mist',
      eyebrow: 'Same destination · same models · same week',
      title: "Swim lanes aren't a metaphor.",
      ratio: [1, 0.6],
      left: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'table',
            size: 'sm',
            columns: ['DMO', 'Strongest lane', '%', 'Weakest lane', '%'],
            numeric: [2, 4],
            rows: [
              { cells: ['Destination Vancouver', 'Canada Travel', '98', 'Business', '8'] },
              {
                cells: ['Visit Fort Myers', 'Shelling & Beaches', '90', 'Outdoor Adventure', '1'],
                highlight: true,
              },
              { cells: ['Visit Park City', 'Trip Logistics', '100', 'Luxury & Dining', '6'], highlight: true },
              { cells: ['Explore St. Louis', 'Midwest Getaways', '43', 'Meetings & Events', '1'] },
              { cells: ['Ski Utah', 'N. America Ski', '90', 'International Ski', '18'] },
            ],
          },
          {
            kind: 'tiles',
            tiles: [
              { value: '71.5%', label: 'mean visibility, best category per DMO' },
              { value: '11.8%', label: 'mean visibility, worst category per DMO' },
            ],
          },
        ],
      },
      right: {
        kind: 'callouts',
        items: [
          {
            text: (
              <>
                Destinations win where they're <b>definitional</b> — and lose the broad aspirational categories
                where they're one of hundreds. Median deepest rank a DMO held: <b>#37</b>. One appeared at{' '}
                <b>#436</b>.
              </>
            ),
          },
          {
            variant: 'invert',
            text: 'Choosing your lanes is now a measurable decision with a 60-point delta attached — not a strategy-offsite vibe.',
          },
        ],
      },
    },

    {
      /* S26 · 23:00–23:45 — the finding almost nobody has clocked, made
         diagrammatic. A straight chain would only show causation; the return arc
         is what makes it a trap you can be stuck outside of.

         Three clicks: the loop, then each box. The loop has to be walked out
         loud before either reading of it lands, and the two boxes are separate
         claims — one about which searches fire, one about perception being
         measurable — so they arrive separately. The loop is one click, not four:
         `Loop` staggers its own nodes on a delay, and a component that invented
         build steps is the trap that stranded three Pipeline boxes. */
      kind: 'oneCol',
      section: 'Destination visibility',
      surface: 'white',
      eyebrow: 'Why perception is upstream of everything',
      title: 'What the model believes decides what the model searches.',
      body: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'loop',
            at: 1,
            width: 1360,
            feedback: "and the answer becomes tomorrow's memory",
            nodes: [
              { label: "Model's stored perception", sub: '"known for X, not Y"' },
              { label: 'Fan-out shape', sub: 'which searches fire' },
              { label: 'Shortlist', sub: 'who gets checked at all' },
              { label: 'The answer', emphasis: true },
            ],
          },
          {
            // `row` already stretches its cells; it is the callout inside the
            // cell that has to be told to fill it. Without `fill`, two boxes of
            // unequal copy sit at unequal heights and read as unequal claims.
            kind: 'row',
            items: [
              {
                kind: 'callouts',
                fill: true,
                at: 2,
                items: [
                  {
                    text: (
                      <>
                        The knowledge base is used less and less to <b>write</b> the answer — but it still decides{' '}
                        <b>which fan-out queries spark</b>. If the model doesn't believe you're a food destination,
                        the food searches fire without you in them. You never even get read.
                      </>
                    ),
                  },
                ],
              },
              {
                kind: 'callouts',
                fill: true,
                at: 3,
                items: [
                  {
                    text: (
                      <>
                        Perception is measurable: themes, sentiment, frequency. Category mode: <b>97% positive</b>.
                        Named mode: <b>80%</b> — and the negatives (cost, crowds, traffic, recovery) are the exact
                        pages nobody writes.
                      </>
                    ),
                  },
                ],
              },
            ],
          },
        ],
      },
    },

    {
      /* S27 · 23:45–24:30 — the conviction beat, and the brightest slide in the
         deck. Minimal data by design: six inputs arriving one per click and
         stacking against the word they add up to. */
      kind: 'stack',
      section: 'Destination visibility',
      surface: 'sky',
      kicker: 'One number, many inputs',
      total: 'Visibility',
      note: "A metric we've never been able to track before. Whether you trust me or not on this one — this is where measurement is going.",
      inputs: [
        'Eyeballs on PR articles',
        'Social mentions & likes',
        'Brand perception',
        'Website traffic',
        'AI visibility — share of answers',
        'Bot traffic to our websites',
      ],
    },

    {
      /* S28 · 24:30–24:50 — the elephant. One word, the size of the room, and
         the last beat of Part 2 before the Part 3 divider.

         Nothing else on the slide by David's instruction: the phrase "the
         elephant in the room" is his to say, not the slide's to print, and a
         one-word statement only works if it is genuinely the only thing there.
         Navy because S27 is the deck's brightest slide and S30 is the capitol
         divider — dropping to the darkest surface between them is the full stop
         the beat needs, and it keeps three capitol slides from running together. */
      kind: 'statement',
      section: 'Destination visibility',
      surface: 'navy',
      eyebrow: 'The elephant in the room',
      // The elephant is anchored to the final N rather than positioned on the
      // canvas: the headline face is still a stand-in (Gabarito for Citrus
      // Gothic Solid), so any fixed left/top would drift the moment the
      // licensed font lands. Wrapping the letter in its own relative box means
      // the emoji tracks the glyph whatever the metrics turn out to be.
      // Sized in `em` for the same reason — it scales with the headline.
      title: (
        <>
          Personalizatio
          <span className="relative inline-block">
            n
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[0.72em] left-1/2 block -translate-x-1/2 rotate-[-16deg] text-[0.5em] leading-none"
            >
              🐘
            </span>
          </span>
          .
        </>
      ),
    },

    /* ══ PART 3 · HOW WE WIN ════════════════════════════════════════════ */

    {
      /* S29 · 24:50–25:05 — the rings appear small here and open full-screen on
         S30, so the motif is recognised before it is explained. */
      kind: 'part',
      section: 'How we win',
      surface: 'capitol',
      label: 'Part 3 of 3',
      title: 'How we win',
      sub: 'Own the center. Defend your rings. Choose your edges.',
      // No sticker here. It opened Part 2 on S23 and was repeated to bookend
      // measurement and strategy — but asked twice it reads as a slide
      // template rather than a question, and Part 3 answers it rather than
      // poses it. S23 keeps it.
      aside: {
        kind: 'rings',
        size: 300,
        core: { label: 'You' },
        bands: [{ label: 'Your lanes' }, { label: 'Your category' }, { label: 'The world' }],
      },
    },

    {
      /* S30 · 25:05–26:10 — the geometry is the claim: control is a radius.
         Honesty guardrail — the Whistler ring labels are illustrative and the
         table numbers are the real ladders. Narrated as "another way to read the
         spread" so S25's data is not double-counted. */
      kind: 'twoCol',
      section: 'How we win',
      surface: 'navy',
      eyebrow: 'Distance from your brand = drop in visibility & control',
      title: 'Every destination lives at the center of its own rings.',
      ratio: [1, 1],
      left: {
        kind: 'rings',
        size: 470,
        core: { label: 'Whistler', sub: 'named · recall · control — own-site 37% of citations' },
        bands: [
          { label: 'BC / West Coast ski' },
          { label: 'Best ski in North America' },
          { label: 'Best places to ski in the world' },
        ],
      },
      right: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            kind: 'table',
            at: 1,
            size: 'sm',
            title: 'The drop-off is measured, not metaphorical',
            columns: ['One ring out…', 'Inner', 'Outer'],
            numeric: [1, 2],
            rows: [
              { cells: ['Ski Utah — N. America ski → world ski', '90%', '18%'], highlight: true },
              { cells: ['Jasper — Cdn mountain towns → outdoor adventure', '88%', '10%'] },
              { cells: ['South Dakota — Great Plains → family US vacations', '89%', '9%'] },
              { cells: ["Whistler's own site — named → category", '37%', '2%'] },
            ],
          },
          {
            kind: 'callouts',
            at: 1,
            items: [
              {
                text: "At the core you control the answer. At the edge you're one of hundreds — blandly praised (97% positive out here, remember) and barely present. Praise without presence is worthless.",
              },
              {
                variant: 'invert',
                text: 'Strategy is now a radius decision: which ring can you hold, and which facts push you one ring further out?',
              },
            ],
          },
        ],
      },
    },

    {
      /* S31 · 26:10–27:10 — the S04 diagram returns, smaller and on the right,
         as the conclusion rather than the claim. Twenty minutes ago it was an
         assertion; here it is what the evidence adds up to. */
      kind: 'twoCol',
      section: 'How we win',
      surface: 'white',
      eyebrow: 'Ownability — the fuel for the next ring out',
      title: 'What can you give the models that nobody else can?',
      ratio: [1, 0.9],
      align: 'top',
      left: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'list',
            title: 'The facts only you hold',
            items: [
              'Access & logistics — how to get here, get around, park',
              'Honest cost & seasonality — the pages that answer the investigator',
              'Live status — openings, closures, conditions, recovery',
              'Facilities data — the convention-center square footage that won the last answer',
              'Neighborhood & itinerary knowledge no OTA can fake',
              "Perspective — a local's point of view on the destination, which nobody can synthesise",
            ],
          },
        ],
      },
      right: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            kind: 'radial',
            at: 1,
            arrows: 'out',
            width: 560,
            height: 330,
            center: { label: 'Destination intelligence' },
            nodes: [{ label: 'LLMs' }, { label: 'PR & earned' }, { label: 'Social / creators' }, { label: 'Paid' }],
          },
          {
            kind: 'callouts',
            items: [
              {
                at: 1,
                variant: 'invert',
                text: 'Stop trying to be the loudest voice about your destination. Be the only source for the things only you know.',
              },
            ],
          },
        ],
      },
    },

    {
      /* S32 · 27:10–28:10 — "content still rules supreme" made concrete. Both
         hero examples (a plain FAQ, a media kit) are cheap to replicate, which
         is the point for a room full of small-budget DMOs. */
      kind: 'twoCol',
      section: 'How we win',
      surface: 'mist',
      eyebrow: "556 DMO pages earned 1,432 citations. Here's what they look like.",
      title: 'Write answers, not ads.',
      ratio: [1, 0.9],
      left: {
        kind: 'bars',
        suffix: '%',
        title: 'Own-site citations by page type',
        data: [
          { label: 'Blog / editorial story', value: 20.9, emphasis: true },
          { label: 'Itinerary / suggested trip', value: 14.0, emphasis: true },
          { label: 'Things to do', value: 13.2 },
          { label: 'Plan your trip / visitor info', value: 12.3 },
          { label: 'Homepage', value: 5.0 },
          { label: 'Events & festivals', value: 2.3 },
          { label: 'Stay / lodging listings', value: 1.7 },
        ],
        note: 'Top four types = 60.4% of everything a DMO site earns.',
      },
      right: {
        kind: 'group',
        gap: 'md',
        items: [
          {
            kind: 'table',
            size: 'sm',
            title: 'The pages that win are answers to questions',
            columns: ['Page', 'Citations'],
            numeric: [1],
            rows: [
              { cells: ['victoria-for-families', '30'] },
              { cells: ['whistler.com/winter-packages', '27'] },
              { cells: ['3-day-park-city-itinerary-for-families', '19'] },
              { cells: ['what-is-fort-myers-known-for', '14'] },
              { cells: ['visitparkcity.com/faq', '11'], highlight: true },
              { cells: ['fort myers media-kit / fast-facts', '11'], highlight: true },
            ],
          },
          {
            kind: 'callouts',
            items: [
              {
                text: (
                  <>
                    A plain <b>FAQ page</b> competes with editorial features. A{' '}
                    <b>media kit built for journalists</b> is being read by machines. The structured-facts page
                    nobody optimizes is exactly the format a model wants.
                  </>
                ),
              },
            ],
          },
        ],
      },
    },

    {
      /* S33 · 28:10–29:05 — ordered by the machine's reading order. The closing
         triplet is the rehearsed line of the back half. */
      kind: 'twoCol',
      section: 'How we win',
      surface: 'white',
      eyebrow: 'What gives you the right to be the answer',
      title: 'Trust signals for the machine. Taste for the traveler.',
      ratio: [1, 0.8],
      align: 'top',
      left: {
        kind: 'group',
        gap: 'lg',
        items: [
          {
            kind: 'list',
            size: 'sm',
            title: 'Trust & authority — can it be verified?',
            items: [
              <>
                <b>Validation:</b> schema, named entities, dates, attributable facts
              </>,
              <>
                <b>Corroboration:</b> awards & accolades — they win the shortlist (28.7% of category prompts hunt
                proof) even though they fade once you're named
              </>,
              <>
                <b>Consistency:</b> same facts everywhere the machine looks — site, GBP, Wikipedia, partners
              </>,
            ],
          },
          {
            kind: 'list',
            size: 'sm',
            title: 'Structure — the formats that get read',
            items: [
              'FAQs written as real traveler questions (§3.3: 65.9% of prompts hunt things-to-do, 32% lodging, 18% timing)',
              'Fact sheets & fast-facts pages — machine-first formats',
              'Citations of your own: name sources, show your work',
            ],
          },
        ],
      },
      // The triplet now leads and is counted, because the order *is* the
      // argument — a run-on sentence let the room hear three parallel options
      // instead of three rungs. Numbered inside the invert box rather than as a
      // `list` panel: this is still the rehearsed line of the back half and it
      // has to keep the conclusion treatment, and a list on hairlines would
      // demote it to evidence. The numerals are the invert ink at reduced
      // opacity — `accent` on `invertBg` is the illegal pairing.
      right: {
        kind: 'callouts',
        items: [
          {
            at: 1,
            variant: 'invert',
            size: 'lg',
            text: (
              <>
                <ol>
                  {[
                    'Authority gets you retrieved.',
                    'Trust gets you cited.',
                    'Taste gets you chosen.',
                  ].map((line, i) => (
                    <li key={line} className="flex gap-3">
                      <span className="font-citrus shrink-0 opacity-60">{i + 1}.</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ol>
                <span className="mt-3 block opacity-70">In that order.</span>
              </>
            ),
          },
          {
            at: 1,
            text: (
              <>
                <b>Taste is what survives synthesis.</b> Perspective, point of view, "why Whistler" — the voice
                that makes the destination feel like somewhere, not a list of amenities. Personalization is taste
                at the individual level.
              </>
            ),
          },
        ],
      },
    },

    {
      /* S34 · 29:05–30:05 — recap only, by design. The five tiles are the
         hallway summary people repeat at lunch; the line is the only thing that
         has to survive the walk to the elevator. */
      kind: 'close',
      section: 'Close',
      surface: 'capitol',
      eyebrow: 'Five numbers to take home',
      tiles: [
        { value: '10.6', label: 'searches behind every destination question' },
        { value: '1,115', label: 'bot searches for "official site" — the demand for you, by name' },
        { value: '1.4→29%', label: 'your site: absent at discovery, dominant at confirmation' },
        { value: '43.5%', label: "of searches check your rivals — a set you didn't pick" },
        { value: '36.3%', label: 'of answers never read the live web at all' },
      ],
      // Exact size, not a token: the two sentences are a parallel pair and have
      // to sit on one line each. At `lg` the first one wraps and orphans
      // "anymore," which breaks the rhythm of the only line that has to survive
      // the walk to the elevator.
      quoteSize: 66,
      quote: (
        <>
          You can't own the narrative anymore.
          <br />
          You can own the <Hl>record</Hl>.
        </>
      ),
      callout:
        'The destination that becomes the trusted source of truth — for humans and machines — is the destination that gets to be the answer.',
    },

    {
      /* S35 · 30:05 — Q&A. Everything after this slide is backup. */
      kind: 'closing',
      section: 'Q&A',
      surface: 'navy',
      title: 'Q&A',
      subline: 'Thank you.',
      contact: ['David Kenworthy · VP, Product & Innovation, MMGY', 'dkenworthy@mmgy.com'],
      qr: { src: QR.linkedin, caption: 'Connect on LinkedIn' },
    },

    /* ══ BACKUP ═════════════════════════════════════════════════════════
       Everything past here is reachable but never presented in sequence.
       ═══════════════════════════════════════════════════════════════════ */

    {
      /* S36 · backup — the full mode-flip table, pulled out of S20 so that slide
         could stay a concept. This is the answer to the Q&A question that asks
         for the numbers behind the two personas. Every figure is from S20. */
      kind: 'twoCol',
      section: 'Backup',
      surface: 'white',
      eyebrow: 'Backup · not presented in sequence',
      title: 'Salesperson → Investigator, in full',
      ratio: [1, 0.7],
      left: {
        kind: 'table',
        columns: ['What changes when the destination is named', 'Shift'],
        numeric: [1],
        rows: [
          { cells: ['Cost checks', '4.5×'] },
          { cells: ['Logistics checks', '3×'] },
          { cells: ['Complaint hunting', '47×'], highlight: true },
          { cells: ['Official-source seeking', '5.8×'], highlight: true },
          { cells: ['Weight given to awards', 'halves'] },
          { cells: ['Positivity — category mode', '97%'] },
          { cells: ['Positivity — named mode', '80%'] },
        ],
      },
      right: {
        kind: 'callouts',
        items: [
          {
            text: 'Every multiplier here is on the same base: the same five DMOs, themes netted and frequency-weighted, category questions measured against named-destination questions.',
          },
          {
            variant: 'invert',
            text: 'The criticism is always cost, crowds, traffic, noise, recovery — never the product. Each one is answerable with a page nobody has written.',
          },
        ],
      },
    },

  ],
}

/**
 * The deck plus the layout appendix.
 *
 * The templates used to be spliced onto the end of `deck` itself, which was
 * right while this was a private repo and the deck was a working document —
 * they were backup slides for Q&A. It is wrong now the deck is published: a
 * public reader hitting Q&A and then falling into twenty-seven specimen
 * layouts reads as a deck that was shipped by accident.
 *
 * So they are off the public deck and behind `/deck?templates=1` instead.
 * Nothing is deleted, nothing is moved, and `archive.tsx` is untouched — the
 * appendix is one query parameter away whenever a layout is needed again.
 */
export const deckWithTemplates: Deck = {
  ...deck,
  slides: [...deck.slides, ...archiveSlides],
}
