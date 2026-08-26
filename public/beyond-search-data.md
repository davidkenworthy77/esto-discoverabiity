# Beyond Search — Rethinking Destination Discoverability

**The complete dataset behind the MMGY research presented at U.S. Travel's ESTO 2026,
Philadelphia.**

Presented by David Kenworthy, Vice President, Product & Innovation, MMGY.
Questions: dkenworthy@mmgy.com · https://esto.mmgyhorizon.ai

---

## How to use this file

This file exists to be **questioned, not read**. Upload it to ChatGPT, Claude, Gemini,
Perplexity or any other assistant and ask it the things that matter to your destination.
It is deliberately dense and repetitive in structure so a model can navigate it: every
figure carries its unit, its base, and the section of the underlying study it came from.

Good questions to ask it:

- "Given my destination is known for X but I want to be found for Y, what does this
  research say about how hard that is?"
- "Which of these findings apply to a convention/meetings audience specifically?"
- "Build me a 90-day plan from the ownability and page-type sections."
- "What would this research predict about my rival set, and how would I test that?"
- "Where does this research contradict conventional SEO advice, and where does it agree?"

**Caveats to hold on to.** This is one corpus, run in 2026, across 22 North American
DMOs. It is a measurement, not a forecast. Model behaviour changes between releases, and
the knowledge-cutoff table below dates faster than anything else here. Nothing in this
file is a guarantee about what any model will do tomorrow.

---

## 1. Scope of the study

| Measure | Value |
|---|---|
| Prompts run | 1,628 |
| Fan-out searches observed | 17,272 |
| Citations traced to source | 24,878 |
| DMOs in the visibility base | 22 |
| DMOs in the fan-out base | 14 |
| DMOs in the citation base | 8 |
| DMOs in the perception base | 5 |
| DMO pages that earned a citation | 556 |
| Citations earned by those pages | 1,432 |
| Year run | 2026 |

Different sections use different bases. Where a figure has a smaller base than 22, the
base is stated with it. Do not merge bases.

---

## 2. Headline findings

| # | Finding | Figure |
|---|---|---|
| 1 | Searches run behind an average destination question | 10.6 |
| 2 | Bot searches for the phrase "official site" | 1,115 |
| 3 | Fan-out searches that name a rival destination | 43.5% |
| 4 | Model answers composed with no live retrieval at all | 36.3% |
| 5 | Own-site share of citations, before vs after being named | 1.4% → 29.1% |

---

## 3. Industry context (external sources, not MMGY data)

These are the only external figures in the study. Everything else is our own corpus.

| Figure | Value | Note |
|---|---|---|
| Travelers globally already planning trips with AI tools | 40% | DTTT / Semrush AI Visibility Index (126M prompts) |
| Travel & hospitality as a ChatGPT query category | #1 industry category | Same source |
| Growth in AI referral traffic to travel sites, Oct 2024 – May 2026 | +2,215% | Same source |

---

## 4. How a bot physically reads a website

The route, in order:

1. Bot arrives
2. Checks the door — robots.txt, sometimes llms.txt
3. Fetches the page — HTML, often without running JavaScript
4. Reads the labels — headings, schema, stated facts
5. Uses or cites the page

The technical checklist, in the order it is presented:

| # | Check | What it does |
|---|---|---|
| 1 | robots.txt | The doorman: which bots may enter, and where |
| 2 | llms.txt | A menu for AI crawlers. Honest note: most models still ignore it |
| 3 | Schema & HTML markup | Machine labels on your facts: events, hours, places, FAQs |
| 4 | Server-side rendering | If it only exists after JavaScript runs, many bots never see it |
| 5 | XML sitemap | The full index of what exists, so nothing is found by luck alone |
| 6 | Core Web Vitals | A page too slow to fetch is a page that does not get read |
| 7 | Accessibility | Clean structure and real alt text are machine-readable twice over |

---

## 5. The two memories, and how often each is used

Every model has two ways of knowing a destination:

1. **The knowledge base** — nearly everything ever published, consumed into training and
   frozen at a cutoff date.
2. **Live search** — the model goes out and searches the web when it needs a current
   answer.

### 5.1 Retrieval rate in our own corpus

| Measure | Value | Base |
|---|---|---|
| Model responses written with no live retrieval | 36.3% | All responses |
| Range across individual DMOs | 16.7% – 40% | Per DMO |

### 5.2 Retrieval behaviour by product

| Product | How often it retrieves | Notes |
|---|---|---|
| Perplexity | Every query | Retrieval is the product by construction; there is no trigger rate to measure |
| Google AI Overviews | Always, when shown | Grounded whenever it appears. It appears on roughly 13% of searches |
| ChatGPT | 18%–35% of prompts | Range reflects methodology, not disagreement about behaviour |
| Gemini | Contextual | Leans on memory unless the question demands freshness |
| Claude | Rarely | Internal knowledge first; searches when the query forces it |

**Why the ChatGPT figure is a range.** Published studies measure different units:
prompt-level (~31%), conversation-level (~18%), and query-level clickstream (~34.5%).
They are not in conflict; they are counting different things. Do not quote a single
number.

### 5.3 ChatGPT retrieval by query intent

| Intent | Approximate search rate |
|---|---|
| Local queries | ~59% |
| Commercial queries | ~53% |
| Informational ("what is") | ~19% |
| Date-specific / current-year | Almost always searches |

Discovery-type queries trigger search at roughly seven times the rate of "what is"
informational queries.

### 5.4 Knowledge cutoffs

Verified August 2026. **This table dates faster than anything else in this file — verify
before relying on it.**

| Model | Knowledge cutoff |
|---|---|
| GPT-5.6 (Sol, Terra, Luna) | 16 February 2026 |
| GPT-5.5 | 1 December 2025 |
| Claude Sonnet 5 | 31 January 2026 |
| Claude Fable 5 / Claude Opus 4.8 | January 2026 |

**Implication.** For most brand-perception prompts, the answer was baked in at training
time. The window to influence it is between knowledge cutoffs, not between crawls — which
makes it a PR and earned-media job rather than a website one.

---

## 6. Query fan-out

A model does not search the phrase the traveler typed. It decomposes the question into
its own searches and runs them in parallel.

| Measure | Value |
|---|---|
| Mean searches per destination question | 10.6 |
| Destination questions triggering at least one live search | 100% |
| Lowest mean, by DMO (San Diego) | 5.31 |
| Highest mean, by DMO (Visit Fort Myers) | 18.85 |

### 6.1 Searches per prompt, by model

| Model | Searches per prompt |
|---|---|
| ChatGPT | 9.13 |
| Gemini | 3.71 |

ChatGPT shatters a question into many separate hunts. Gemini stays closer to the
traveler's original wording.

### 6.2 A real fan-out, in the order it happened

From an Explore St. Louis run — a single convention-planning prompt produced 18 searches.
The first seven, verbatim:

1. `top convention cities 2025 Las Vegas Orlando Chicago Atlanta rankings`
2. `Cvent Top Meeting Destinations 2025 "Top 50"`
3. `Las Vegas Convention Center size "square feet" 2024`
4. `Visit Las Vegas "meeting planners" site:visitlasvegas.com`
5. `Georgia World Congress Center official site "exhibit space"`
6. `San Diego Convention Center "square feet" "Visit San Diego"`
7. `Colorado Convention Center Denver "square feet" 2025`

Note the patterns: third-party rankings first, then named publications, then hard facts
with a year attached, then `site:` operators against official sources.

### 6.3 What the fan-out searches are hunting

Percentage of destination questions producing each search intent. Categories are not
mutually exclusive.

| Search intent | % of destination questions |
|---|---|
| Ranking (best, top, leading) | 85.2% |
| Official / authority source | 36.3% |
| Recency (year, latest, current) | 34.5% |
| Branded (names a destination) | 30.8% |
| Proof / awards / rankings | 28.7% |
| Guides (how to, tips) | 23.2% |
| Reviews | 8.3% |
| Scrutiny (problems, worth it?) | 0.9% |

**The shape of this table is the finding.** The model's first move is to find somebody
else's list. Scrutiny is almost absent at this stage — and it flips later, once the model
has named you.

### 6.4 Most common two-word phrases

Place names stripped out, across all 17,272 searches.

| # | Phrase | Occurrences |
|---|---|---|
| 1 | official site | 1,115 |
| 2 | national park | 689 |
| 3 | ski resorts | 597 |
| 4 | convention center | 469 |
| 5 | family friendly | 428 |

Also notable: `2024 2025` is the 7th most common phrase in the entire corpus, at 390
occurrences.

*(A sixth entry, "travel leisure" at 528, was excluded from the presented table: it is a
publication name that survived the place-name strip, an artefact of counting two-word
strings rather than a thing travelers ask for.)*

| Official-source demand | Value |
|---|---|
| Destination questions triggering at least one hunt for an official source | 36.3% |
| All fan-out searches reaching for an official source | 12.9% |

### 6.5 Recency

| Measure | Value |
|---|---|
| Destination questions triggering at least one recency search | 34.5% |
| Occurrences of the phrase "2024 2025" | 390 (7th most common phrase overall) |

The models append years to their own searches. They are actively filtering for current
information, and an undated page cannot prove it is current.

---

## 7. The rival set

| Measure | Value |
|---|---|
| Fan-out searches naming a rival destination | 43.5% |
| Prompts where at least one rival is named | 67.6% |
| Distinct rivals pulled in per question, when it happens | 7.4 |

### 7.1 Rival sets the models actually assembled

Rival sets exclude continents, countries and states, and are matched against each DMO's
own tracked competitor leaderboard.

| Destination | Prompts naming a rival | Rivals the model brought in |
|---|---|---|
| Love Beverly Hills | 66.9% | Paris, Tokyo, London, Maldives |
| Visit KC | 65.6% | Chicago, Minneapolis, St. Louis |
| Revelstoke | 63.7% | Whistler, Banff, Jackson Hole, Chamonix |
| Visit Fort Myers | 49.0% | Key West, Miami, Naples, Orlando |
| Explore Asheville | 36.6% | Paris, Tokyo, New Orleans, Aspen |

**Implication.** The model does not think in DMO categories. It thinks in traveler
intent, and it will assemble a competitive set you did not choose and would not have
picked.

---

## 8. Citations — who the models actually read

Base: 24,878 traced citations across 8 DMOs.

| Source type | Share of citations |
|---|---|
| Independent blogs & creators | 54.7% |
| Travel & news media | 9.7% |
| Booking & OTA | 8.9% |
| Other destinations' sites | 7.7% |
| Your own DMO site | 6.0% |
| Enthusiast / niche media | 5.8% |
| Government & public lands | 3.3% |
| Reference (Wikipedia etc.) | 1.1% |
| Review platforms | 0.2% |

Two things to note. Over half the evidence is written by independent creators nobody
commissioned. And rival DMO sites out-cite your own site: 7.7% versus 6.0%.

Individual bloggers — globalgrasshopper.com, travelbabbo.com — are cited across 8–10
different destinations, the same portability as Condé Nast Traveler.

### 8.1 The category/named split

This held for **8 of 8 DMOs, with no exceptions.**

| Stage | Own-site share of citations |
|---|---|
| Before the model names you (category questions) | 1.4% |
| After the model names you (destination questions) | 29.1% |

At 29.1% the DMO site is the single largest source in the answer.

Worked examples of the same split:

| Destination | Category | Named |
|---|---|---|
| Beverly Hills | 0% | 51.8% |
| Whistler | 2% | 37% |
| Fort Myers | 0.4% | 16.7% |

**Implication.** You are close to invisible while the model is deciding who to consider,
and dominant once it has decided. The fight is for the shortlist, not the confirmation.

### 8.2 Where citations land, by page depth

| Depth | Share of DMO citations |
|---|---|
| Homepage | 5.0% |
| 1 level deep | 20.7% |
| 2 levels deep | 35.3% |
| 3 levels deep | 27.7% |
| 4+ levels deep | 11.4% |

74.4% of citations land two or more levels deep. The pages being cited are the ones
nobody redesigns and nobody checks the render of.

### 8.3 Own-site citations by page type

Base: 556 DMO pages, 1,432 citations.

| Page type | Share |
|---|---|
| Blog / editorial story | 20.9% |
| Itinerary / suggested trip | 14.0% |
| Things to do | 13.2% |
| Plan your trip / visitor info | 12.3% |
| Events & festivals | 5.0% |
| Stay / lodging listings | 2.3% |

The top four page types account for **60.4%** of everything a DMO site earns.

### 8.4 Individual pages that earned the most citations

| Page | Citations |
|---|---|
| victoria-for-families | 30 |
| whistler.com/winter-packages | 27 |
| 3-day-park-city-itinerary-for-families | 19 |
| what-is-fort-myers-known-for | 14 |
| visitparkcity.com/faq | 11 |
| fort myers media-kit / fast-facts | 11 |

Note what these are: questions, answered. Not campaigns.

---

## 9. Model personalities

Different search indexes sit underneath each product: **Bing** behind ChatGPT, **Google**
behind Gemini and AI Mode, **Brave** behind Claude. Three retrieval stacks, three
different source profiles — which is why the same question returns visibly different
answers depending on where it is asked.

Practical read: your website can realistically win ChatGPT. Your creator and earned
strategy wins Gemini and Perplexity. One budget, two different games.

*(Grok and Claude citation volumes in this corpus were too thin to report.)*

---

## 10. Destination visibility — the baseline

Share of responses mentioning the destination, across 22 DMOs and all question
categories.

| Measure | Value |
|---|---|
| Mean visibility, all DMOs, all categories | 39.9% |

By model:

| Model | Mean visibility |
|---|---|
| Google AI Mode | 50.0% |
| (second) | 41.6% |
| (third) | 40.6% |
| (fourth) | 39.9% |
| (fifth) | 30.9% |
| (sixth) | 30.8% |

Claude and Grok mostly answer from memory — and still match the searching models. Their
picture of a destination is set, influential, and unmoved by anything shipped this
quarter.

### 10.1 Swim lanes — visibility by category

Same destination, same models, same week. The spread is roughly 60 points.

| DMO | Strongest lane | % | Weakest lane | % |
|---|---|---|---|---|
| Destination Vancouver | Canada Travel | 98 | Business | 8 |
| Visit Fort Myers | Shelling & Beaches | 90 | Outdoor Adventure | 1 |
| Visit Park City | Trip Logistics | 100 | Luxury & Dining | 6 |
| Explore St. Louis | Midwest Getaways | 43 | Meetings & Events | 1 |
| Ski Utah | N. America Ski | 90 | International Ski | 18 |

| Aggregate | Value |
|---|---|
| Mean visibility, best category per DMO | 71.5% |
| Mean visibility, worst category per DMO | 11.8% |
| Median deepest rank a DMO held | #37 |
| Deepest rank observed | #436 |

**Implication.** Destinations win where they are definitional and lose the broad
aspirational categories where they are one of hundreds. Choosing your lanes is a
measurable decision with a 60-point delta attached.

### 10.2 The rings — visibility by distance from your brand

The swim-lane spread, recast as concentric rings. One ring out from your name, measured:

| One ring out… | Inner | Outer |
|---|---|---|
| Ski Utah — N. America ski → world ski | 90% | 18% |
| Jasper — Cdn mountain towns → outdoor adventure | 88% | 10% |
| South Dakota — Great Plains → family US vacations | 89% | 9% |
| Whistler's own site — named → category | 37% | 2% |

---

## 11. Perception — why it is upstream of everything

The loop, in order:

1. The model's **stored perception** of you ("known for X, not Y")
2. decides the **fan-out shape** — which searches fire
3. which decides the **shortlist** — who gets checked at all
4. which decides **the answer**
5. and the answer becomes tomorrow's memory

The knowledge base is used less and less to *write* the answer, but it still decides
*which fan-out queries spark*. If the model does not believe you are a food destination,
the food searches fire without you in them. You are never read, so you can never be
cited.

### 11.1 Sentiment, by question mode

Base: 5 DMOs, themes netted, frequency-weighted.

| Mode | Positive sentiment |
|---|---|
| Category mode | 97% |
| Named mode | 80% |

The negatives that appear in named mode are consistent across destinations: **cost,
crowds, traffic, noise, recovery**. Never the product itself. Every one of them is
answerable with a page nobody has written.

### 11.2 Salesperson → Investigator

The most useful frame in the research. The model changes character between the two
stages:

| | Category mode ("salesperson") | Named mode ("investigator") |
|---|---|---|
| Behaviour | Sells you a shortlist | Checks the specifics |
| Sources | Hunts "best of" lists on 9 of 10 questions | Goes to official and primary sources |
| Evidence | Leans on awards & proof to pick winners | Costs, conditions, logistics, problems |
| Sentiment | 97% positive, almost incapable of criticism | 80% positive, will surface negatives |

Those two readers want different pages. Most DMO sites are written entirely for the
first one.

---

## 12. Ownability — what only you can supply

The facts no OTA, blogger or rival can provide:

- **Access & logistics** — how to get here, get around, park
- **Honest cost & seasonality** — the pages that answer the investigator
- **Live status** — openings, closures, conditions, recovery
- **Facilities data** — e.g. the convention-centre square footage that won the last answer
- **Neighbourhood & itinerary knowledge** no OTA can fake
- **Perspective** — a local's point of view on the destination, which nobody can synthesise

The #1 factor the models cite as driving their recommendation is **accessibility** —
ranked first for 11 of 21 DMOs (flights, drive times, transit, walkability). The model
can only weigh accessibility it can find stated somewhere.

---

## 13. Trust, structure and taste

### 13.1 Trust & authority — can it be verified?

- **Validation** — schema, named entities, dates, attributable facts
- **Corroboration** — awards and accolades. They win the shortlist (28.7% of category
  prompts hunt for proof) and fade once you are named
- **Consistency** — the same facts everywhere the machine looks: site, Google Business
  Profile, Wikipedia, partners

### 13.2 Structure — the formats that get read

- FAQs written as real traveler questions
- Fact sheets and fast-facts pages — machine-first formats
- Citations of your own: name your sources, show your work

Supporting intent data: 65.9% of prompts hunt things-to-do, 32% lodging, 18% timing.

### 13.3 The order

1. **Authority** gets you retrieved.
2. **Trust** gets you cited.
3. **Taste** gets you chosen.

In that order. Taste is what survives synthesis — perspective, point of view, "why
Whistler". Both `why-whistler` and `history-of-west-hollywood` appear in the top-cited
pages. Personalization is taste at the individual level.

---

## 14. The elephant in the room: personalization

Every answer is assembled for one person. Two travelers ask the same question and get
different answers. There is no ranking to hold and no position to defend — which is why
the strategic conclusion is about owning the centre rather than holding a rank.

---

## 15. Source notes, in presentation order

These are the per-slide provenance notes from the deck, verbatim.

1. Industry: DTTT / Semrush AI Visibility Index (126M prompts). External stats — only slide that uses them.
2. Concept + diagram pattern: Centium, 'Query Fan-Out' (centium.ai/intelligence/query-fan-out). Queries drawn from our DMO corpus.
3. Centium §3.1
4. Centium §3.6 — verbatim searches. Alt example: Vancouver food halls, 35 searches, one per market + 'official site'.
5. Centium §3.2 — intent classifier over 17,272 searches
6. Centium §3.4
7. Centium §3.2 recency intent · §3.4 phrase table · §3.6 verbatim examples
8. Centium §3.5 — matched against each DMO's tracked competitor leaderboard; continents/countries/states excluded
9. Centium §5.1–5.3. Rival DMO sites out-cite your own site: 7.7% vs 6.0%.
10. Centium §5.4–5.5 · Beverly Hills 0%→51.8% · Whistler 2%→37% · Fort Myers 0.4%→16.7%
11. Centium §4.1–4.2 · perception base: 5 DMOs, themes netted, frequency-weighted
12. Centium §5.1 · cutoffs verified Aug 2026, re-check week of show
13. Centium §5.6. Grok/Claude citation volumes too thin to report.
14. Centium §6 depth data · crawlability from MMGY testing, framed as 'go audit your own config'
15. Centium §7 — all-prompts group
16. Centium §7 — swim lane spread
17. Centium §4.2 + fan-out corpus. Perception base: 5 DMOs, stated on slide in small print.
18. Centium §7 swim-lane spread recast as rings · §5.5 own-site split · §3.5 rival sets · outer ring: one of hundreds, ranks run to #436
19. Centium §8 — recommendation factors
20. Centium §6
21. Centium §3.2–3.3, §6 · why-whistler and history-of-west-hollywood both in top-cited pages
22. Centium §4.1–4.2 · perception base: 5 DMOs

---

## 16. Contact

This file does not hold all the answers, and it is not meant to. If it raises a question
it cannot settle, that is the point — please get in touch and let's carry on the
conversation.

**David Kenworthy** — Vice President, Product & Innovation, MMGY
dkenworthy@mmgy.com

The written research: https://esto.mmgyhorizon.ai
The slides as presented: https://esto.mmgyhorizon.ai/deck

*Beyond Search — Rethinking Destination Discoverability. MMGY research, presented at
U.S. Travel's ESTO 2026, Philadelphia.*
