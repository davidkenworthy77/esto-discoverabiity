import { Hl } from '../components/kit'
import type { DeckSlide } from './types'

/* ══════════════════════════════════════════════════════════════════════════
   THE ARCHIVE — layout backup slides.

   These are the original shell slides: one per template, built to exercise the
   whole kit before there was any content. They now live after the Q&A slide as
   an appendix, so the layouts stay browsable from inside the deck itself and
   nothing that was designed gets lost.

   ⚠ Every word here is placeholder and none of the numbers are real. Nothing in
   this file should ever be presented as content — it is a pattern reference.
   Do not delete it to tidy up; David asked for it kept.

   The live catalogue is still /kit. This exists so the templates are reachable
   mid-talk without leaving the deck.
   ══════════════════════════════════════════════════════════════════════════ */

const PHOTO = {
  skyline: '/esto/photos/philadelphia-skyline-dusk.jpg',
  parkway: '/esto/photos/philadelphia-parkway-portrait.jpg',
} as const

export const archiveSlides: DeckSlide[] = [
  {
    kind: 'section',
    surface: 'mist',
    section: 'Appendix',
    index: 0,
    title: 'Layout appendix',
    subtitle:
      'Everything past this point is a template reference, not part of the talk. Placeholder copy throughout.',
  },

  /* ── Open ─────────────────────────────────────────────────────────── */
  {
    kind: 'title',
    title: (
      <>
        Ideas that <Hl>travel</Hl>
      </>
    ),
    subtitle: 'A placeholder title slide for the ESTO 2026 deck system.',
    meta: ['Presenter name · Title', 'Organization', 'ESTO 2026 · Philadelphia'],
    photo: PHOTO.skyline,
  },

  {
    kind: 'agenda',
    items: [
      { title: 'Where we are', note: '5 min' },
      { title: 'What changed', note: '10 min' },
      { title: 'What we did', note: '10 min' },
      { title: 'What it means for you', note: '10 min' },
      { title: 'Questions', note: '5 min' },
    ],
  },

  {
    kind: 'statement',
    title: (
      <>
        The room already <Hl>knows</Hl> the problem
      </>
    ),
    subline:
      'Placeholder. A statement slide carries one idea at the size of the room — use it to land the argument, not to summarise it.',
    curve: true,
  },

  /* ── 01 ───────────────────────────────────────────────────────────── */
  {
    kind: 'section',
    index: 1,
    title: 'Where we are',
    subtitle: 'Placeholder section divider.',
    photo: PHOTO.parkway,
  },

  {
    kind: 'stats',
    eyebrow: 'The picture today',
    title: 'Three numbers to start',
    stats: [
      { value: 68, suffix: '%', label: 'Placeholder statistic describing the current state.' },
      { value: 2.4, decimals: 1, suffix: 'x', label: 'Placeholder comparison against a prior period.' },
      { value: 190, suffix: 'K', label: 'Placeholder volume figure with a short explanatory line.' },
    ],
    footnote: 'Source: placeholder. Every figure in a live deck must be real and attributable.',
  },

  {
    kind: 'chart',
    eyebrow: 'Trend',
    title: 'The line that matters',
    chart: {
      type: 'column',
      suffix: '%',
      data: [
        { label: '2021', value: 34 },
        { label: '2022', value: 41 },
        { label: '2023', value: 47 },
        { label: '2024', value: 58 },
        { label: '2025', value: 71, emphasis: true },
      ],
    },
    source: 'Source: placeholder.',
  },

  {
    kind: 'bigNumber',
    value: 71,
    suffix: '%',
    label: (
      <>
        Placeholder claim the room should <Hl>remember</Hl>
      </>
    ),
    source: 'Source: placeholder.',
  },

  /* ── 02 ───────────────────────────────────────────────────────────── */
  {
    kind: 'section',
    index: 2,
    title: 'What changed',
    subtitle: 'Placeholder section divider.',
  },

  {
    kind: 'heading',
    eyebrow: 'The turn',
    title: (
      <>
        Three things moved at <Hl>once</Hl>
      </>
    ),
    subline:
      'Placeholder. A heading slide is a statement with room for a second thought — use it to set up the slides that follow rather than to make the argument itself.',
  },

  {
    kind: 'ideas',
    eyebrow: 'Three shifts',
    title: 'What moved under us',
    ideas: [
      {
        title: 'The first shift',
        body: 'Placeholder. One or two sentences saying what changed and why it matters to the people in the room.',
      },
      {
        title: 'The second shift',
        body: 'Placeholder. Keep each idea to a single claim — the numbered list does the work of separating them.',
      },
      {
        title: 'The third shift',
        body: 'Placeholder. Three is the right number here; a fourth idea usually belongs on its own slide.',
      },
    ],
  },

  {
    kind: 'split',
    photo: PHOTO.parkway,
    media: 'left',
    eyebrow: 'In practice',
    title: 'What this looks like',
    body: 'Placeholder. The split layout is the everyday content slide — a picture doing the emotional work and a short paragraph doing the rest.',
  },

  {
    kind: 'quote',
    quote: 'A short line someone else said, kept under twelve words',
    attribution: 'Name Surname',
    role: 'Title, Organization',
  },

  /* ── 03 ───────────────────────────────────────────────────────────── */
  {
    kind: 'section',
    index: 3,
    title: 'What we did',
    subtitle: 'Placeholder section divider.',
  },

  {
    kind: 'process',
    eyebrow: 'Approach',
    title: 'Four steps',
    steps: [
      { title: 'Listen', body: 'Placeholder description of the first step.' },
      { title: 'Frame', body: 'Placeholder description of the second step.' },
      { title: 'Build', body: 'Placeholder description of the third step.' },
      { title: 'Learn', body: 'Placeholder description of the fourth step.' },
    ],
  },

  {
    kind: 'cards',
    eyebrow: 'The work',
    title: 'Three things we built',
    cards: [
      { kicker: 'One', title: 'First thing', body: 'Placeholder. A sentence on what it is and who it is for.' },
      { kicker: 'Two', title: 'Second thing', body: 'Placeholder. Keep the three cards parallel in shape and length.' },
      { kicker: 'Three', title: 'Third thing', body: 'Placeholder. If one card needs twice the words, it is a slide.' },
    ],
  },

  {
    kind: 'timeline',
    eyebrow: 'How it ran',
    title: 'The year in five moves',
    milestones: [
      { when: 'Q1 2025', title: 'First milestone', body: 'Placeholder description.' },
      { when: 'Q2 2025', title: 'Second milestone', body: 'Placeholder description.' },
      { when: 'Q3 2025', title: 'Third milestone', body: 'Placeholder description.' },
      { when: 'Q4 2025', title: 'Fourth milestone', body: 'Placeholder description.' },
    ],
  },

  {
    kind: 'compare',
    eyebrow: 'Before and after',
    title: 'What actually differs',
    columns: ['Before', 'After'],
    highlight: 1,
    rows: [
      { label: 'First dimension', cells: ['Placeholder', 'Placeholder'] },
      { label: 'Second dimension', cells: [false, true] },
      { label: 'Third dimension', cells: [false, true] },
      { label: 'Fourth dimension', cells: ['Placeholder', 'Placeholder'] },
    ],
  },

  {
    kind: 'photoGrid',
    eyebrow: 'In the room',
    title: 'What it felt like',
    photos: [
      { alt: 'Delegates in conversation between sessions' },
      { alt: 'A speaker mid-session from the floor' },
      { alt: 'Detail shot — signage or wayfinding' },
      { alt: 'Wide shot of the general session' },
      { alt: 'Small-group workshop' },
      { alt: 'Evening reception' },
    ],
  },

  /* ── 04 ───────────────────────────────────────────────────────────── */
  {
    kind: 'section',
    index: 4,
    title: 'What it means for you',
    subtitle: 'Placeholder section divider.',
  },

  {
    kind: 'callouts',
    eyebrow: 'Takeaways',
    title: 'Four things to take home',
    rows: [
      { label: 'If you do one thing', value: 'Placeholder — the single action worth taking on Monday.' },
      { label: 'If you have a budget', value: 'Placeholder — what to spend it on and roughly how much.' },
      { label: 'If you have a team', value: 'Placeholder — who needs to be in the room for this.' },
      { label: 'If you have neither', value: 'Placeholder — the version that costs nothing but attention.' },
    ],
  },

  {
    kind: 'accordion',
    eyebrow: 'Detail',
    title: 'The longer answers',
    items: [
      { title: 'How did you measure it?', body: 'Placeholder. Interactive blocks hold the appendix material — open on request, out of the way otherwise.' },
      { title: 'What would you do differently?', body: 'Placeholder answer.' },
      { title: 'What did it cost?', body: 'Placeholder answer.' },
    ],
  },

  {
    kind: 'tabs',
    eyebrow: 'Depending on you',
    title: 'Three ways in',
    panels: [
      { label: 'If you are a DMO', body: 'Placeholder. Tabs carry parallel options — three packages, three audiences, three years. Keep the panels the same shape as each other.' },
      { label: 'If you are a brand', body: 'Placeholder second panel.' },
      { label: 'If you are an agency', body: 'Placeholder third panel.' },
    ],
  },

  {
    kind: 'people',
    eyebrow: 'Who worked on this',
    title: 'The people behind it',
    columns: 4,
    people: [
      { name: 'First Last', role: 'Role or title', org: 'Organization' },
      { name: 'First Last', role: 'Role or title', org: 'Organization' },
      { name: 'First Last', role: 'Role or title', org: 'Organization' },
      { name: 'First Last', role: 'Role or title', org: 'Organization' },
    ],
  },

  {
    kind: 'statement',
    surface: 'coral',
    title: (
      <>
        Ideas only count when they <Hl>move</Hl>
      </>
    ),
    subline: 'Placeholder closing argument.',
  },

  {
    kind: 'closing',
    title: 'Thank you',
    subline: 'Placeholder. Leave the room with the one thing you want them to do next.',
    contact: ['Presenter name', 'email@organization.com', '@handle'],
    cta: { label: 'Get the deck', href: '#1' },
  },
  ]
