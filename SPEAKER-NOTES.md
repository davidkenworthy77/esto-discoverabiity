# Beyond Search — speaker notes

**ESTO 2026 · Tuesday Aug 25, 10:15–11:00 · Franklin 3/4 · 30 min + Q&A**
David Kenworthy · VP, Product & Innovation, MMGY

This file is the companion to `src/deck/content.tsx`. The deck holds the words
on screen; this holds the words you say. They are keyed by slide number — if a
slide moves, move its notes with it.

**Timing pressure.** 35 slides in 30 minutes is Take-Off-Talk pace, and the run
of show now ends at **30:05** — S28 (the elephant) added 20 seconds that were
not taken from anywhere. The
pre-agreed cuts, in order: fold **S08** (bot mechanics) into **S22** (SEO), then
fold **S16** (recency) into **S14** (intent) as a callout. S28 is a third and
cheaper cut — the line survives as a spoken bridge with no slide at all.

**Clicks.** Slides that build are marked ⏎ with the number of clicks. The pips
in the bottom bar show where you are; `→` finishes the builds before it moves on,
`←` unwinds them. `Home` / `End` skip builds entirely. Clicking anywhere on the
slide advances — only the left eighth goes back.

If a slide shows everything at once and clicking does nothing, look in the bar
for an orange **STILL** badge. That mode exists for printing and screenshots;
reloading the page clears it.

---

## Open

### S01 · Title · 0:00
- Straight in, no throat-clearing: "for the next half hour we're going inside the
  machine — what actually happens between a traveler's question and an AI's answer"
- One promise up front: you'll leave knowing which fights you can win this
  quarter, and which you can't

### S02 · Why listen to me · 0:00–1:30
- One line of role: I run product and innovation at MMGY — I build the platforms
  destinations live on
- Why listen to me? Because I'm in the trenches. This isn't me repeating other
  people's content — we run this research ourselves, on real destinations, every week
- For the past year we've been recording what the models actually do when someone
  asks about a destination: 22 DMOs, eleven thousand answers, twenty-five thousand
  citations, seventeen thousand bot searches — captured verbatim
- Everything you're about to see comes from that work. I'll show my work

> **Why it's built this way:** "I'm in the trenches" is the credential — doing
> the work, not quoting it. Pre-empts the vendor-skepticism the room was primed
> with on Monday (Satisfi myth-busting session). The four counts get equal weight
> with the name, because the counts *are* the credential.

The "I'm in the trenches" bar was cut, but the beat it created — name, pause,
numbers — was right, so the space it held is still there.

### S03 · The evolving landscape · 1:30–3:15
- Discovery is scattered: assistants, search, social, maps, creators — the website
  is one stop among many, and increasingly a late one
- Three numbers, then we move: 40% of travelers already plan with AI · travel is
  ChatGPT's #1 category · AI referrals to travel sites up 2,215%
- Watch the boxes: AI assistants keeps growing while every other surface steps
  down — that's the next five years on one slide
- We've watched this movie before, with social. The variety of experiences
  collapsed. These days when I find a hidden gem on TikTok and turn up — I'm there
  with 7,000 of my closest friends who found the same secret
- There's a serious sustainable-tourism conversation buried inside that. Not for
  today — park it, happy to talk after
- Turn: traffic is the wrong conversation. The question is what the machine says
  about you to the people who never arrive

> **Why it's built this way:** the arrows point **inward**, at the traveler.
> They reverse on S04 — same picture, control reversed, which is the whole
> argument of the session. The grow/shrink loop is stepped rather than smooth so
> the room reads it as ticks, not breathing. It runs on a loop; you don't have to
> time anything to it.

### S04 · Destination intelligence · 3:15–4:15 · ⏎ 2 clicks
- The thesis of the whole session: we stop competing for the click, and start
  supplying the answer
- The website stops being the destination and becomes Destination Intelligence —
  the source of truth every surface draws from: LLMs, PR, paid, social, partners
- That means new metrics. We're going to get into exactly what those look like
  later in this session
- Ask the room: does that give anybody a little anxiety? It should — we've just
  said out loud that we no longer want traffic for its own sake
- And there's a big conversation behind that for many of you: when traffic drops,
  how the website of the future becomes a revenue driver. Like sustainable travel
  on the last slide — real conversation, not for today
- Bridge: "that sounds like agency talk. So let's open the hood — the data
  convinced us, and I think it'll convince you"

> **Why it's built this way:** the same diagram as S03 with the centre swapped
> and the arrows reversed. The audience sees it twice more — here as a claim, and
> on S31 as the conclusion. The diagram sits alone on the left first; the
> conclusion lands on the right on your click, so the room reads the picture
> before it is told what it means.
>
> Two clicks now, not one. The first box is the defensive half of the thesis —
> stop chasing the click. The second is the offensive half: the website becomes
> the *experience*, the thing you can give a traveler that an answer box can't.
> Land them separately or the room reads ahead of you.

### S05 · Our goals haven't changed · 4:15–4:45
- After the anxiety beat — breathe. Our goals have not changed
- We're still here to make our destinations better, to grow the visitor economy,
  and to do tourism responsibly for the people who live there
- What's changing is the how: the surfaces travelers discover us on, and the
  services we build to meet them there
- The mission is the mandate. The methods are the moment
- Bridge: "so here's how we'll spend the next 25 minutes"

> **Why it's built this way:** the three goals are numbered, so they read as
> objectives the room can count back rather than three examples of a mood. The
> "what changes is the how" line is pushed to the floor of the slide — the
> objectives hold the middle, and the turn lands last.

### S06 · Agenda · 4:45–5:00
- Three parts: how it works, how we measure it, how we win
- Fair warning: part one is dense with numbers — all of them from real
  destinations, none of them modeled
- 15 seconds, don't linger

---

## Part 1 · Under the hood

### S07 · Divider · 5:00
- Four steps between question and answer: one question → many searches → sources
  read → one answer
- We watched this pipeline run eleven thousand times on real destinations — here's
  each step in turn
- First, 90 seconds of basics so everyone's on the same page — then we go deeper
  than the basics ever go

### S08 · How a bot reads your site · 5:00–6:00 — **CUT CANDIDATE**
- Second piece of basics: how these things physically enter and read a website
- Walk the route on the right first — the bot arrives, checks the door, fetches
  the page, reads the labels, then uses or cites you. Five steps, that's the lot
- Then the checklist on the left: seven things, and none of them are new. This is
  the same technical hygiene we've been doing for fifteen years
- Two honest notes: most models still ignore llms.txt, so don't treat publishing
  one as a strategy. And many bots don't run JavaScript — if your content only
  exists after JS runs, they never see it
- Don't linger. The point of the list is that it's boring and finite — these are
  the basics, and everything after this slide stands on them

> **If timing runs over,** this folds into S22. Kept separate because the
> baseline should be stated before going deep, and it inoculates against "but
> what about robots.txt" derailing Q&A.
>
> The two callout boxes are gone. A numbered list of seven already reads as
> "these are the basics" — a box next to it saying so was the slide explaining
> its own layout.

### S09 · Two memories · 6:00–7:15
- Quick basics so nobody gets left behind — 60 seconds
- One: the knowledge base. Nearly every piece of content on the internet has been
  consumed and lives in the model's memory — including everything it ever read
  about your destination. Frozen at a cutoff date
- Two: live search. When the bot needs a current answer, it goes and searches the
  internet just like we would. It cuts out the middleman — and does a lot of work
  doing it: about ten and a half searches per destination question on average
- If that's new to you, it gets you off to a great start — and other sessions this
  week cover the basics well
- Here's the thing though: a lot of agencies and organizations stop right there.
  They don't dig into what it actually means — which prompt fired which search,
  where each sentence of the answer came from, chasing that trail
- That's where we're going for the next fifteen minutes

> **Why it's built this way:** deliberately generous framing — the basics are
> table stakes and everything after is proprietary depth, without disparaging
> other sessions.
>
> Each card carries one sentence in a deliberately oversized box: two panels
> this big *are* the diagram of "there are two of these", and the shape only
> reads if the words are few. The 10.6 is no longer printed here — you say it,
> which keeps it a teaser rather than something the room reads ahead of you.
> Its own slide is S12.

### S10 · A third never searches · 7:15–8:15
- Straight off the back of the question S09 left hanging — which memory do they
  use? Answer: it depends entirely on which one you asked
- A third of the time there's no live search at all: 36.3% of responses in our
  run had no retrieval, composed entirely from training memory
- Walk the rows. Perplexity searches on every single query — retrieval isn't a
  decision it makes, it's what the product *is*. AI Overviews are grounded every
  time they appear, because the user already ran a search
- ChatGPT is the interesting one: somewhere between a fifth and a third,
  depending entirely on intent. Ask it something local and it searches about 59%
  of the time. Ask it "what is" and it drops to about 19%
- Claude and Gemini lean on memory unless the question forces freshness
- Land it: for most brand-perception prompts, the answer was baked in at training
  time. The window to influence it is between knowledge cutoffs, not between crawls
- Point at the cutoff table: even the newest of these stopped learning in
  February. GPT-5.5 stopped in December 2025. Think about what has changed in
  your destination since then — and none of it is in there

> **Why it's built this way:** the old "two of five answers" line was an average
> standing in for a spread that runs from never to always — and the spread is
> the finding. The logos let the room find their own tool in the list.
>
> **Say the range as a range.** The published ChatGPT figures disagree (31% of
> prompts, ~18% of conversations, 34.5% of queries) because every vendor
> measures a different unit. Don't let it harden into one number on stage.
>
> **Open item:** cutoffs are David's own figures, current as of Aug 2026 —
> re-check the week of the show. The Copilot / GPT-4o row (Oct 2023) that used to
> carry this beat is gone; nothing on the table is more than nine months old now,
> so the line has to do the work the old date did.

### S11 · Query fan-out, explained · 8:15–9:15 · ⏎ 6 clicks
- This behavior has a name: query fan-out. The model does not search the phrase
  the traveler typed — it breaks the question into its own searches
- Walk the cascade: one sentence at the top becomes a spread of searches — one
  reaching for rankings, one for a named publication, one for a hard fact with a
  year attached, one for the official site, one for what real people say on Reddit
- Each of those searches finds its own sources. The final answer is stitched
  together from all of them
- So the question that matters is no longer "do we rank for the keyword" — it's
  "do we show up in the searches the model actually runs"
- And now let me show you how much of this is happening

> **Clicks:** one per card, left to right, then the summary callout. Each card
> carries a caption naming what that search is reaching for — the intent is the
> finding, not the strings.

### S12 · Fan-out volume · 9:15–10:15 · ⏎ 1 click
- How much fan-out? 10.6 searches behind the average destination question in our data
- 100% of destination questions triggered at least one live search — not a single
  one went unsearched
- *(click)* Two philosophies, in the bars: ChatGPT runs nine searches per prompt
  to Gemini's under four. Gemini stays close to the traveler's wording; ChatGPT
  shatters the question into separate hunts
- So the keyword you optimized for isn't the query being run — it's been split into
  ten queries you've never seen
- Range is huge: San Diego 5.3, Fort Myers 18.9 per question

> **Why it's built this way:** kills keyword thinking without saying "SEO" once.
> The left half lands alone and holds; the model comparison arrives on the click.
>
> The 97%/73% trigger-rate line was cut from under the bars — those rates are
> now S10's whole subject, and stating them twice made S10 a repeat. The bars
> are about *depth per search*; S10 is about *whether it searches at all*.

### S13 · Fan-out, live · 10:15–11:45 · ⏎ 8 clicks
- Now watch one answer get built, live, in sequence — I'll click through exactly
  what the model did
- Click 0: the conversation. One question about convention destinations
- Clicks 1–2: it builds a shortlist — rankings first, then the industry's own list
  at Cvent. Borrowed judgment
- Click 3 on: it verifies. Square footage, exhibit space, hard numbers — with a
  year attached
- Clicks 4–7: and look WHERE it verifies — site:visitlasvegas.com, official site,
  "Visit San Diego," "Visit Denver." It goes to the official source for the facts
- Pattern to name out loud: shortlist from rankings → verify with facts → confirm
  at the official source
- Land the line: the destinations with a clean, factual, findable facilities page
  won this answer before it was written

> **Clicks:** seven cards in the real order the model ran them, then the pattern
> callout. `official site`, `site:` and the years are picked out in every card —
> that highlighting is the argument, so point at it.

### S14 · What the searches hunt · 11:45–12:30
- Zoom out from one answer to all seventeen thousand searches: what are they hunting?
- First move, 85% of the time: somebody else's "best of" list. Third-party rankings
  are the model's shortlisting machine
- Point at the bottom bar: scrutiny — problems, complaints, "is it worth it" — 0.9%.
  Almost zero suspicion at this stage
- Hold that thought. It flips completely in a few slides

> Narrate the top bar and the bottom bar only. The middle is there so the shape is
> honest, not so it gets read out.

### S15 · "Official site" · 12:30–13:30
- We stripped every place name out of all seventeen thousand searches and counted
  what was left
- The number one phrase in the entire corpus isn't a season, an activity, or a
  landmark. It's "official site" — 1,115 times
- The rest of the top five is exactly what you'd expect: national park, ski
  resorts, convention center, family friendly
- More than a third of destination questions trigger at least one hunt for an
  official source
- The machines are literally asking for you by name. The demand is measured and enormous
- Leave the tension hanging: so does the supply show up? Hold that question — the
  answer is coming

> Demand side of a pair. S19 is the supply side. Don't resolve it here.

### S16 · The bots check the date · 13:30–14:15 — **CUT CANDIDATE**
- A finding that surprised us: the bots check the date
- A third of destination questions trigger a recency search — and "2024 2025" is
  literally the seventh most common phrase in the whole corpus. The models type
  years into their own searches
- They're filtering for current information — and an undated page can't prove it's current
- Cheapest fix in this whole talk: date your content, refresh the seasonal pages,
  and make sure the pages that claim to be current actually are
- Stale doesn't fail loudly. It just quietly stops being picked

> **If timing runs over,** this folds into S14 as a callout.

### S17 · The rival set · 14:15–15:00
- While it's researching you, the model comparison-shops: 43.5% of all fan-out
  searches name a rival destination
- When it happens, it averages more than seven rivals per question
- And look who: Asheville gets weighed against Paris and Tokyo. Beverly Hills
  against the Maldives
- The model doesn't think in DMO categories or state lines — it thinks in traveler intent
- Ask the room: do you know who YOU'RE being compared against? Most destinations
  have never seen this list

### S18 · Who AI actually reads · 15:00–16:15
- So who does AI actually read? More than half the evidence: independent blogs and
  small creators
- Your own site: six percent. Other destinations' websites out-cite yours — 7.7 against 6
- And the long tail is absolute: 1,748 domains, none over 2%, top ten together
  barely 13%
- There is no list to buy onto. A media plan built around five big outlets touches
  maybe 5% of the evidence
- An individual blogger shows up across eight to ten different destinations — same
  portability as Condé Nast Traveler

> Two gut punches in order: half the evidence is small independent publishers, and
> rivals' sites beat yours. Kills the "get us in Travel + Leisure" reflex.

### S19 · The headline · 16:15–17:30 · ⏎ 1 click
- Here's the supply side of that 1,115: before the traveler names you, 1.4% of the
  citations are your website
- Four DMOs in the set were cited zero times. Zero — across every category question
  asked of them
- *(click)* The moment the traveler names you: 29.1% — the single largest source in
  the answer
- **Say the numbers, then stop talking. Three full seconds.**
- The line: you don't own the discovery stage. You own the confirmation stage
- Eight of eight DMOs show it. No exceptions. This is the fact the rest of the
  session is built on

> **Open item:** check with Michael whether Visit Denver can be named on the zero
> line before this ships.

### S20 · Salesperson → Investigator · 17:30–18:45 · ⏎ 1 click
- The most useful frame in this whole session. Same model, two personalities
- Ask a broad category question — best beach towns in Florida — and it's a
  salesperson: builds a shortlist from best-of lists, leans on awards, praises
  everybody. 97% positive. Almost incapable of criticism
- *(click)* Name a destination — is Fort Myers worth it in October? — and it becomes
  an investigator: cost checks quadruple, logistics triple, complaint-hunting goes
  up 47 times, and it runs to the official source. Awards stop mattering
- Name the destination, and the criticism arrives: cost, crowds, traffic, noise,
  recovery. Never the product
- Every one of those is answerable with a page nobody has written — a real cost
  page, a getting-around page, a recovery-status page
- Why this matters: it tells you WHAT to write based on WHERE the traveler is in
  the funnel. Top of funnel: win the lists. Bottom of funnel: answer the investigator

> The full seven-row multiplier table is a **backup slide (S36)** for Q&A.

### S21 · Model personalities · 18:45–19:45
- Same question, very different readers. ChatGPT is the official-source model:
  picky, authority-biased, only 742 distinct URLs, and it cites your own site three
  and a half times more than Perplexity
- It's also the only model that meaningfully reads government and public-lands sources
- Gemini and Perplexity are the opposite: broad and blog-heavy — nearly two thousand
  URLs each, sixty percent creators
- Part of the reason: different indexes underneath — Bing behind ChatGPT, Google
  behind Gemini, Brave behind Claude
- The takeaway for a CMO: your website can realistically win ChatGPT. Your creator
  and earned strategy wins Gemini and Perplexity. One budget, two different games

### S22 · SEO isn't dead · 19:45–20:30
- Anyone hoping AI killed SEO: bad news. It moved two levels down
- 95% of the citations DMO sites earn land on interior pages. Nearly three-quarters
  are two or more levels deep. The homepage gets 5%
- The homepage is not the asset. The article is
- SEO was never really about search engines — it was about being machine-readable.
  The machines just got stricter and far less forgiving
- One homework item: ask whoever runs your CDN whether AI crawlers can actually
  reach your site. Nobody in marketing has ever read that config — and it now
  decides your discoverability

---

## Part 2 · Destination visibility

### S23 · Divider · 20:30–21:15
- Part two: how do you measure success when you've stopped worshipping traffic?
- Destination visibility — a metric class we've never been able to track before:
  how you're seen across every surface, and how you're perceived inside the models'
  knowledge
- Four components: share of voice, brand perception, human eyeballs, bot traffic
- The sticker question — are we tracking the destination or the DMO? Both,
  separately. Visibility tracks the place. Citations track your domain. Whistler
  can be thriving in the answers while whistler.com is invisible in the evidence.
  Knowing which you're looking at is half the discipline
- We measure this with Centium — say it once, factually, move on

### S24 · The baseline · 21:15–22:00
- The baseline exists — most destinations have just never taken it
- Across 22 DMOs: mentioned in about 40% of answers overall. Gemini is the most
  generous at 50%, Perplexity the toughest at 31%
- Note the asterisks: Claude and Grok mostly answer from memory — and still match
  the searching models. Their picture of you is set, and it's influential
- You can't manage what you've never measured. Every strategy conversation from
  here starts with this number — and yours starts with yours

### S25 · Swim lanes · 22:00–23:00
- Same destination, same models, same week — a 60-point swing depending on which
  question gets asked
- The headline no longer prints the number, so **say it**: swim lanes aren't a
  metaphor, they're a 60-point spread. The two tiles underneath are the proof
- Tell the Fort Myers story: 90% visibility for shelling and beaches. 1% for
  outdoor adventure. Same beaches
- Park City: 100% on trip logistics, 6% on luxury and dining
- Destinations win where they're definitional and lose the broad aspirational
  categories where they're one of hundreds
- The median deepest rank in our set was #37. One destination turned up at #436 —
  435 places got named first *(pause for the laugh)*
- Choosing your lanes is now a measured decision with a 60-point delta attached —
  not a strategy-offsite vibe

### S26 · Perception is upstream · 23:00–23:45 · ⏎ 3 clicks
- Here's the part almost nobody has clocked: what the model believes decides what
  the model searches
- The knowledge base writes fewer answers these days — but it still shapes the
  fan-out. It decides which searches spark
- If the model doesn't believe you're a food destination, the food searches fire
  without you in them. You never even get read. You lost before retrieval started
- Which means brand work IS discoverability work now. Perception isn't the soft
  metric anymore — it's upstream of the plumbing
- And it's measurable: themes, sentiment, frequency — the same run that gives you
  visibility gives you perception

> **Why it's built this way:** the return arc is the point. A straight chain would
> only show causation; the loop is what makes it a trap you can be stuck outside of.

### S27 · Visibility · 23:45–24:30 · ⏎ 6 clicks
- Pull it together: visibility is one number with many inputs
- Name each one as it arrives: eyeballs on PR articles · social mentions and likes ·
  brand perception · website traffic · AI visibility · bot traffic to our websites
- Human attention and machine attention, measured side by side
- This is a new metric. Whether you trust me or not on this one — I believe this is
  where destination measurement is going
- Bridge: "so if that's the scoreboard — how do we actually score? Part three"

> One click per input. The conviction beat, and the brightest slide in the deck —
> minimal data by design.

---

## Part 3 · How we win

### S28 · The elephant in the room · 24:30–24:50 · **NEW**
- One word, an eyebrow and an elephant sitting on the N. Let it land before you
  say anything — the joke does the setup for you
- "There's an elephant in the room, and we haven't talked about it yet"
- Everything so far has been about being *found* — visibility, perception,
  citations. None of it survives contact with the fact that every answer is
  assembled for one person
- Two travelers ask the same question and get different answers. There is no
  ranking to hold, no position to defend — the answer is built per person
- Don't resolve it here. This is the question Part 3 spends ten minutes answering:
  own the center, and personalization has to draw from you

> **Why it's built this way:** an eyebrow, one word, no subline. The elephant is
> anchored to the final N rather than placed on the canvas — the headline face is
> still a stand-in, so a fixed position would drift the moment the licensed font
> lands. It is the deck's only full-colour graphic and its only emoji: a
> deliberate one-off for the one slide that is a joke.
>
> Navy because S27 is the deck's brightest slide and S29 is the capitol divider:
> dropping to the darkest surface between them is the full stop the beat needs,
> and it stops three capitol slides running together.
>
> **Timing.** This slide is the 20 seconds that push the close from 29:45 to
> 30:05. If the room is tight, this is a cheap cut — the line survives as a
> spoken bridge into Part 3 with no slide at all.

### S29 · Divider · 24:50–25:05
- Part three: where do you actually fight?
- Own the center. Defend your rings. Choose your edges — I'll show you what I mean
- 15-second beat, straight through

> The "are we tracking the destination — or the DMO?" sticker is off this slide
> and stays on S23 alone. Asked twice it reads as a slide template rather than a
> question — and Part 3 answers it rather than poses it.

### S30 · The rings · 25:05–26:10 · ⏎ 1 click
- Another way to read the spread you just saw: every destination lives at the
  center of its own rings
- At the core — your name — you have recognition, recall, and control: 37% of the
  evidence is Whistler's own site once Whistler is named
- Move out one ring: BC ski, West Coast ski — you're definitional, you're still winning
- Keep going: best ski in North America, best places to ski in the world — now
  you're up against Zermatt, Aspen, Chamonix, Queenstown, and hundreds more. Ranks
  run to #436
- The drop-off is measured: Ski Utah goes 90% to 18% moving one ring out. Jasper 88
  to 10. South Dakota 89 to 9
- And remember: out at the edge everything is 97% positive — blandly praised and
  barely present. Praise without presence is worthless
- Strategy is now a radius decision: which ring can you hold, and which facts push
  you one ring further out?

> **Honesty guardrail:** the Whistler ring labels are illustrative; the table
> numbers are the real ladders. Narrate as "another way to read the spread" so
> S25's data isn't double-counted.

### S31 · Ownability · 26:10–27:10 · ⏎ 1 click
- So what's the fuel for pushing out a ring? What can you give the models that
  nobody else can?
- The unfakeable facts: access, honest cost, live status, facilities data, real
  local knowledge — no OTA, no blogger, no rival can supply these
- And the last one on the list is the one machines cannot synthesise at all: a
  local's point of view on their own destination
- *(click)* Here's the diagram from the start of the session again
  — Destination Intelligence at the center. Twenty minutes ago it was a claim.
  Now it's earned
- Stop trying to be the loudest voice about your destination. Be the only source
  for the things only you know

> The "emerging segments" beat lives here verbally: use owned facts to enter
> adjacent rings.
>
> **The accessibility stat is off the slide** — it was a second argument competing
> with the list for the same attention. If you still want it, say it as a way into
> the first list item: accessibility ranked #1 for 11 of 21 DMOs, and the model can
> only weigh accessibility it can find stated somewhere.

### S32 · Write answers, not ads · 27:10–28:10
- What actually earns citations on a DMO site? Write answers, not ads
- Editorial, itineraries, things-to-do, plan-your-trip: 60% of everything a DMO
  site earns
- Read the winning pages out loud — they're questions in the traveler's own words:
  victoria-for-families, what-is-fort-myers-known-for, the perfect 3-day Park City
  itinerary for families
- Two to call out at a DMO conference: Park City's plain FAQ page earned 11
  citations — competitive with editorial features
- And Fort Myers' media kit fact sheet earned 11. A page built for journalists is
  being read by machines. The structured-facts page nobody optimizes is exactly the
  format a model wants
- Both of those cost almost nothing to build. Cheapest wins in this whole deck

### S33 · Trust, taste & structure · 28:10–29:05 · ⏎ 1 click
- Last piece: what gives you the right to be the answer?
- Trust signals the machine can check: schema, named entities, dates, facts that
  can be verified — and the same facts everywhere it looks
- Awards earn their keep at the shortlist stage — nearly a third of category
  questions hunt for proof — then fade once you're named. Use them where they work
- Structure: FAQs written as real traveler questions, fact sheets, fast facts. The
  machine-first formats
- Read the three off the box, counted: one, authority gets you retrieved. Two,
  trust gets you cited. Three, taste gets you chosen. In that order
- Then land taste — the thing that survives synthesis. Why-whistler and
  history-of-west-hollywood are both top-cited pages. Voice and point of view still
  matter; at the individual level that's personalization

> The triplet is numbered and now leads the right-hand column, because the *order*
> is the argument — run together as one sentence the room heard three parallel
> options instead of three rungs. "Taste without authority is invisible" came off
> the slide; it is still the right thing to say out loud after the taste box.

### S34 · Close · 29:05–30:05
- Five numbers to walk out with — read them, slowly: 10.6 searches behind every
  question · 1,115 hunts for "official site" · 1.4 to 29 percent · 43.5% checking
  your rivals · 36.3% never reading the live web
- No new information now — just the line: you can't own the narrative anymore. You
  can own the record
- The destination that becomes the trusted source of truth — for humans and for
  machines — is the destination that gets to be the answer
- That's Destination Intelligence. That's the work

### S35 · Q&A · 30:05–45:00
Contact on screen: **dkenworthy@mmgy.com**, with the LinkedIn QR on a white card
to the right — a code needs dark modules on a light ground, so it keeps its own
card whatever the slide sits on.

- Seed the first question yourself: "the one I always get is — isn't this just SEO
  with a new name? Partly yes. Here's the part that isn't…"
- Prepared answers ready for:
  - does llms.txt matter
  - can you influence a model
  - what can a small DMO do with no budget
  - who should own this internally
  - what's a citation worth to a board

---

## Backup slides

Everything after Q&A. Reachable with `End`, or by typing the slide number into
the URL hash — never presented in sequence.

| Slide | What | Reach for it when |
|---|---|---|
| S36 | Salesperson → Investigator, full multiplier table | Someone asks for the numbers behind the two personas |
| S37+ | Layout appendix — one slide per template, placeholder copy | You want to show the system itself, or need a shape mid-conversation |

---

## Sources

The micro-type that used to sit at the bottom of each slide has been taken off
the slides. Every line is preserved verbatim, in deck order, in the `SOURCES`
array at the top of `src/deck/content.tsx` — ready to build one end slide from.

One of them is not Centium and should stay attributed wherever they land: S03's
external figures come from DTTT / the Semrush AI Visibility Index, and it is the
only slide in the talk that uses outside data.

## Open items before this ships

- **Scan-test the S35 QR** on a phone. The code is untouched, but it was cut
  out of a share-card screenshot and nobody has pointed a camera at it yet.
- **The sources slide** — see the Sources section above.
- **Visit Denver** — confirm with Michael that it can be named on the S19 zero line.
- **Model cutoffs** on S10 — verified Aug 2026, re-check the week of the show.
- **Licensed fonts** — Gotham and Citrus Gothic Solid are standing in as
  Montserrat and Gabarito. See `README.md`.
