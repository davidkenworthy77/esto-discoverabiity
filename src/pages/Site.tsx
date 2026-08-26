import { useEffect } from 'react'
import {
  BarChart,
  Callout,
  DataTable,
  ModelRates,
  PlainList,
  Pipeline,
  Radial,
  Rings,
  StatTiles,
} from '../components/kit'
import { MmgyLogo } from '../components/kit/MmgyLogo'
import { EstoLogo } from '../components/kit/Brand'
import { SOURCES } from '../deck/content'
import {
  ArcHero,
  ColCaption,
  ColHead,
  ColP,
  ContactCard,
  DATA_FILE,
  Figure,
  H3,
  P,
  PartOpener,
  Prose,
  Pull,
  Rise,
  ScrollCue,
  Section,
  SiteFooter,
  SiteHeader,
  Split,
  Wide,
} from '../site/Layout'

/**
 * BEYOND SEARCH — the written version.
 *
 * The talk, restructured for someone reading it alone on a laptop rather than
 * watching it in a room. That is a different job from the deck and the page is
 * not a transcript of it: a slide can put four words on a wall and let the
 * speaker carry the rest, and a page cannot.
 *
 * So the numbers, the tables and the diagrams are the deck's own — same
 * components, same data, lifted straight across — and the connective prose
 * between them is written for reading. Every figure carries a caption saying
 * what it shows, because nobody is standing next to it explaining.
 *
 * The blocks keep their ESTO surfaces. They are the client's brand and they are
 * what the room saw; the MMGY house is the chrome around them. See site/Layout.
 */
export default function Site() {
  useEffect(() => {
    document.title = 'Beyond Search — Rethinking Destination Discoverability | MMGY'
  }, [])

  return (
    <div id="top" className="bg-esto-white">
      <SiteHeader />
      <Hero />

      {/* ══ OVERVIEW ═══════════════════════════════════════════════════ */}
      <Section id="overview">
        <Prose>
          <Rise>
            <p className="font-gotham text-[21px] leading-[1.65] text-esto-navy">
              Travelers have stopped starting at a search box. They ask an assistant, and the assistant answers —
              having quietly run a dozen searches of its own, read a few dozen pages, and assembled something that
              never links back to most of them.
            </p>
          </Rise>
          <P>
            That changes what a destination website is for. For twenty years it competed for a click. It now has a
            second job that nobody budgeted for: being the source a machine reads before it writes an answer about
            you to somebody you will never meet.
          </P>
          <P>
            This is what we found when we watched that happen — 1,628 prompts, 17,272 searches and 24,878 traced
            citations across two dozen destination marketing organisations. Not a forecast. A measurement.
          </P>
        </Prose>

        <Wide>
          <Figure
            caption="The five numbers the talk comes down to. Each one is unpacked below."
            source="MMGY / Centium analysis, 2026."
          >
            <div className="rounded-sm bg-esto-mist p-8">
              <StatTiles
                surface="mist"
                tiles={[
                  { value: '10.6', wordy: true, label: 'searches behind every destination question' },
                  { value: '1,115', wordy: true, label: 'bot searches for "official site" — the demand for you, by name' },
                  { value: '43.5%', wordy: true, label: 'of searches check your rivals — a set you didn’t pick' },
                  { value: '36.3%', wordy: true, label: 'of answers never read the live web at all' },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        {/* Both radials get the full column rather than half of a Split.
            They were 520px wide inside a ~500px cell, so they were clipped and
            the reader had to scroll a box sideways to see the diagram the
            argument turns on. A picture that needs to be seen whole should not
            be competing with a paragraph for width — the words go underneath. */}
        <Wide>
          <Rise>
            <h3 className="font-citrus mt-16 text-[26px] uppercase leading-[1.15] text-esto-navy sm:text-[32px]">
              Discovery scattered. Data commoditized.
            </h3>
            <p className="font-gotham mt-5 max-w-[720px] text-[17px] leading-[1.7] text-esto-navy/85">
              The traveler now sits at the centre of a dozen surfaces, and your website is one of them — sampled
              alongside social, creators, maps, search and, increasingly, an assistant that speaks for all of them.
            </p>
          </Rise>

          <Figure
            scroll
            caption="Every surface pointing in at the traveler. Attention scattered, and almost none of it yours."
          >
            <div className="flex min-w-[680px] justify-center rounded-sm bg-esto-navy px-6 py-10 sm:px-10">
              <Radial
                surface="navy"
                arrows="in"
                pulse
                width={780}
                height={430}
                coreSize={168}
                center={{ label: 'Traveler' }}
                nodes={[
                  { label: 'AI assistants', emphasis: true },
                  { label: 'Social' },
                  { label: 'Creators' },
                  { label: 'Website' },
                  { label: 'Maps' },
                  { label: 'Search' },
                ]}
              />
            </div>
          </Figure>

          <Rise>
            <div className="mt-10">
              <StatTiles
                surface="white"
                tiles={[
                  { value: '40%', wordy: true, label: 'of travelers globally already plan trips with AI tools' },
                  { value: '#1', wordy: true, label: 'travel & hospitality is the top industry category for ChatGPT queries' },
                  { value: '+2,215%', wordy: true, label: 'growth in AI referral traffic to travel sites, Oct 2024 – May 2026' },
                ]}
              />
              <ColCaption>Industry context — the only external figures in this research.</ColCaption>
            </div>
          </Rise>

          <Rise>
            <h3 className="font-citrus mt-20 text-[26px] uppercase leading-[1.15] text-esto-navy sm:text-[32px]">
              The website stops being the destination. It becomes the source.
            </h3>
            <p className="font-gotham mt-5 max-w-[720px] text-[17px] leading-[1.7] text-esto-navy/85">
              The old picture put your website at the end of a journey: the traveler discovers you somewhere, and
              eventually arrives. The new one reverses the arrows. You are no longer one of the surfaces being
              sampled — you are the thing every other surface draws from.
            </p>
          </Rise>

          <Figure scroll caption="The same picture, arrows reversed. You are the source they all draw from.">
            <div className="flex min-w-[680px] justify-center rounded-sm bg-esto-capitol px-6 py-10 sm:px-10">
              <Radial
                surface="capitol"
                arrows="out"
                width={780}
                height={430}
                coreSize={176}
                center={{ label: 'Destination intelligence', sub: 'the website, rebuilt as a system of record' }}
                nodes={[
                  { label: 'Search engines' },
                  { label: 'PR & earned' },
                  { label: 'Partners & OTAs' },
                  { label: 'Social & creators' },
                  { label: 'Paid media' },
                  { label: 'LLMs / AI answers' },
                ]}
              />
            </div>
          </Figure>

          <Rise>
            <div className="mt-10">
              <Callout surface="white" variant="invert" size="lg">
                We stop competing for the click and start supplying the answer. Authority is reclaimed by becoming
                the trusted source of truth for the destination — for humans and for machines.
              </Callout>
            </div>
          </Rise>
        </Wide>

        <Prose>
          <P>
            None of which changes what a DMO is for. The mission is the same: make the destination better, grow the
            visitor economy, do tourism responsibly. What changes is the <b>how</b> — the surfaces travelers
            discover you on, and the services you build to meet them there.
          </P>
        </Prose>
      </Section>

      {/* ══ PART 1 ═════════════════════════════════════════════════════ */}
      <Section id="how-it-works" band>
        <PartOpener
          kicker="Part one"
          title="How does it work?"
          lede="Under the hood of AI discovery — the plumbing, the fan-out, and the sources the models actually read."
        />

        <Prose>
          <H3>The mechanics still matter</H3>
          <P>
            Before anything else: a bot has to be able to get in and read the page. This part is not new and it is
            not glamorous, but skip it and nothing else below works.
          </P>
        </Prose>

        {/* Horizontal, on its own full width, with the dotted travel line
            running left to right. The deck runs it vertically because a
            half-slide is narrow; a page section is not, and across is how a
            route reads. It scrolls inside its own box on a phone. */}
        <Wide>
          <Figure
            caption="The route a crawler physically takes through your site, in order."
            scroll
          >
            <div className="min-w-[860px] rounded-sm bg-esto-white p-8">
              <Pipeline
                surface="white"
                size="sm"
                steps={[
                  { label: 'Bot arrives' },
                  { label: 'Checks the door', sub: 'robots.txt · llms.txt' },
                  { label: 'Fetches the page', sub: 'HTML — often without running JS' },
                  { label: 'Reads the labels', sub: 'headings · schema · facts' },
                  { label: 'Uses or cites' },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        <Prose>
          <Figure caption="Seven checks. None of them are new; all of them are still load-bearing.">
            <PlainList
              surface="white"
              numbered
              size="sm"
              items={[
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
              ]}
            />
          </Figure>

          <H3>Every model has two ways of knowing you</H3>
          <P>
            The first is the <b>knowledge base</b>: nearly everything ever published on the internet, consumed into
            the model's training and frozen at a cutoff date. The second is <b>live search</b> — when the bot needs
            a current answer, it goes out and searches, much as you would.
          </P>
          <P>
            Most coverage of "AI search" stops there. The interesting question is the one underneath: which of the
            two is a given model actually using when it answers a question about your destination?
          </P>

          <H3>A third of answers never read the live web at all</H3>
          <P>
            In our run, 36.3% of model responses were composed entirely from training memory, with no live
            retrieval — a range of 16.7% to 40% depending on the destination.
          </P>
          <Pull
            value="36.3%"
            label="of model responses were written with no live retrieval — composed entirely from training memory"
          />
          <P>
            But the average hides the finding. Whether a model searches at all depends almost entirely on which
            model you asked, and on what you asked it.
          </P>
        </Prose>

        <Wide>
          <Figure
            caption="Retrieval is architecture for some products and a decision for others. Perplexity searches on every query by construction; AI Overviews are grounded whenever they appear, because the user already ran a search."
            source="Published trigger-rate studies vary by methodology — prompt-level vs conversation-level, web UI vs API. The ChatGPT range spans those definitions."
          >
            <div className="rounded-sm bg-esto-mist p-8">
              <ModelRates
                surface="mist"
                rows={[
                  { mark: 'perplexity', name: 'Perplexity', rate: 'Every query', note: 'retrieval is the product — there is no trigger rate to measure' },
                  { mark: 'google', name: 'AI Overviews', rate: 'Always', note: 'grounded whenever it appears — and it appears on ~13% of searches' },
                  { mark: 'chatgpt', name: 'ChatGPT', rate: '18–35%', highlight: true, note: 'intent decides: ~59% on local questions, ~19% on "what is"' },
                  { mark: 'gemini', name: 'Gemini', rate: 'Contextual', note: 'somewhere in the middle; leans on memory unless freshness is demanded' },
                  { mark: 'claude', name: 'Claude', rate: 'Rarely', note: 'internal knowledge first — searches when the query forces it' },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        <Prose>
          <P>
            The consequence is the part worth sitting with. For most brand-perception prompts, the answer was baked
            in at training time. The window to influence it is <b>between knowledge cutoffs</b>, not between crawls
            — which is a PR and earned-media job, not a website one.
          </P>

          <H3>One question is never one search</H3>
          <P>
            When a model does search, it does not search the phrase the traveler typed. It breaks the question into
            its own searches — query fan-out — and runs them in parallel. In our corpus that averaged 10.6 searches
            per destination question, and 100% of destination questions triggered at least one.
          </P>
          <Pull value="10.6" label="searches run per destination question · 17,272 searches across 1,628 prompts and 14 DMOs" />
          <P>
            The keyword you optimised for is not the query being run. It has been split into ten queries you have
            never seen, each reaching for something different: a ranking, a named publication, a hard fact, the
            current year, an official source, community opinion.
          </P>
        </Prose>

        <Split
          figure={
            <div className="rounded-sm bg-esto-mist p-8">
              <BarChart
                surface="mist"
                data={[
                  { label: 'ChatGPT — searches per prompt', value: 9.13, display: '9.13', emphasis: true },
                  { label: 'Gemini — searches per prompt', value: 3.71, display: '3.71' },
                ]}
              />
              <ColCaption>Searches run per prompt, by model.</ColCaption>
            </div>
          }
        >
          <ColHead>Two retrieval philosophies</ColHead>
          <ColP>
            ChatGPT shatters a question into nine separate hunts. Gemini stays much closer to the traveler's
            original wording. Same question, two completely different reading strategies — and two different sets
            of pages read as a result.
          </ColP>
        </Split>

        <Split
          flip
          figure={
            <div className="rounded-sm bg-esto-mist p-8">
              <BarChart
                surface="mist"
                data={[
                  { label: 'Ranking (best, top, leading)', value: 85.2, display: '85.2%', emphasis: true },
                  { label: 'Official / authority source', value: 36.3, display: '36.3%' },
                  { label: 'Recency (year, latest, current)', value: 34.5, display: '34.5%' },
                  { label: 'Branded (names a destination)', value: 30.8, display: '30.8%' },
                  { label: 'Proof / awards / rankings', value: 28.7, display: '28.7%' },
                  { label: 'Guides (how to, tips)', value: 23.2, display: '23.2%' },
                  { label: 'Reviews', value: 8.3, display: '8.3%' },
                  { label: 'Scrutiny (problems, worth it?)', value: 0.9, display: '0.9%' },
                ]}
              />
              <ColCaption>
                % of destination questions producing each search intent. Categories overlap.
              </ColCaption>
            </div>
          }
        >
          <ColHead>The model's first move: find someone else's list</ColHead>
          <ColP>
            85% of the time it goes hunting for a third-party "best of" list. Rankings are its shortlisting
            machine, and they are written by people you do not employ.
          </ColP>
          <ColP>
            Now look at the bottom of that chart. Scrutiny — problems, complaints, "is it worth it" — is 0.9%. At
            this stage the model is almost incapable of suspicion. Hold that thought; it flips completely once you
            are named.
          </ColP>
        </Split>

        <Prose>
          <P>
            Strip the place names out of all 17,272 searches and count what is left, and the most common phrase in
            the entire corpus is not a season, an activity or a landmark.
          </P>
        </Prose>

        <Wide>
          <Figure caption='The top two-word phrases across the whole corpus, place names removed. "Official site" is the machines asking for you, by name.'>
            <div className="rounded-sm bg-esto-mist p-8">
              <DataTable
                surface="mist"
                columns={['#', 'Two-word phrase', 'Occurrences']}
                numeric={[2]}
                rows={[
                  { cells: ['1', 'official site', '1,115'], highlight: true },
                  { cells: ['2', 'national park', '689'] },
                  { cells: ['3', 'ski resorts', '597'] },
                  { cells: ['4', 'convention center', '469'] },
                  { cells: ['5', 'family friendly', '428'] },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        <Prose>
          <P>
            36.3% of destination questions trigger at least one hunt for an official source, and 12.9% of all
            fan-out searches are reaching for one. The demand for an authoritative source is real, measured and
            enormous. The open question is whether the supply shows up.
          </P>

        </Prose>

        <Split
          figure={
            <div className="rounded-sm bg-esto-mist p-8">
              <StatTiles
                surface="mist"
                direction="column"
                tiles={[
                  { value: '34.5%', label: 'of destination questions trigger at least one recency search — a named year, "latest", "current"' },
                  { value: '390', label: '"2024 2025" is the 7th most common phrase in the entire corpus' },
                ]}
              />
            </div>
          }
        >
          <ColHead>The bots check the date</ColHead>
          <ColP>
            The models append years to their own searches. They are actively filtering for current information —
            and an undated page cannot prove it is current.
          </ColP>
          <div className="mt-8">
            <Callout surface="white" variant="invert">
              Stale loses silently. Date your pages. Refresh the seasonal ones. Keep "current" pages actually
              current.
            </Callout>
          </div>
        </Split>

        <Prose>
          <H3>The model comparison-shops your rivals. Every time.</H3>
          <P>
            43.5% of fan-out searches name a rival destination — and when it happens, the model pulls in 7.4
            distinct rivals per question. That rival set is not the one in your competitive analysis. The model
            does not think in DMO categories; it thinks in traveler intent.
          </P>
        </Prose>

        <Wide>
          <Figure caption="The rival sets the models actually assembled. Asheville is being weighed against Paris and Tokyo.">
            <div className="rounded-sm bg-esto-mist p-8">
              <DataTable
                surface="mist"
                columns={['Destination', 'Prompts naming a rival', 'Who the model brought in']}
                numeric={[1]}
                rows={[
                  { cells: ['Love Beverly Hills', '66.9%', 'Paris, Tokyo, London, Maldives'], highlight: true },
                  { cells: ['Visit KC', '65.6%', 'Chicago, Minneapolis, St. Louis'] },
                  { cells: ['Revelstoke', '63.7%', 'Whistler, Banff, Jackson Hole, Chamonix'] },
                  { cells: ['Visit Fort Myers', '49.0%', 'Key West, Miami, Naples, Orlando'] },
                  { cells: ['Explore Asheville', '36.6%', 'Paris, Tokyo, New Orleans, Aspen'] },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        <Prose>
          <H3>Who AI actually reads</H3>
          <P>
            We traced 24,878 citations back to their sources. Two things stand out, and neither is comfortable.
          </P>
        </Prose>

        <Wide>
          <Figure
            caption="Share of all traced citations by source type. Independent blogs and creators are over half of everything the models read — and your own site is 6.0%, behind other destinations' sites at 7.7%."
            source="MMGY / Centium §5.1–5.3, 24,878 citations."
          >
            <div className="rounded-sm bg-esto-mist p-8">
              <BarChart
                surface="mist"
                data={[
                  { label: 'Independent blogs & creators', value: 54.7, display: '54.7%', emphasis: true },
                  { label: 'Travel & news media', value: 9.7, display: '9.7%' },
                  { label: 'Booking & OTA', value: 8.9, display: '8.9%' },
                  { label: "Other destinations' sites", value: 7.7, display: '7.7%' },
                  { label: 'Your own DMO site', value: 6.0, display: '6.0%' },
                  { label: 'Enthusiast / niche media', value: 5.8, display: '5.8%' },
                  { label: 'Government & public lands', value: 3.3, display: '3.3%' },
                  { label: 'Reference (Wikipedia etc.)', value: 1.1, display: '1.1%' },
                  { label: 'Review platforms', value: 0.2, display: '0.2%' },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        <Prose>
          <P>
            Individual bloggers — globalgrasshopper.com, travelbabbo.com — get cited across eight to ten different
            destinations, the same portability as Condé Nast Traveler. Half the evidence the model reads about you
            is written by people you have never commissioned.
          </P>

        </Prose>

        <Split
          figure={
            <div className="rounded-sm bg-esto-mist p-8">
              <StatTiles
                surface="mist"
                direction="column"
                tiles={[
                  { value: '1.4%', wordy: true, label: 'Before they name you — of category-question citations land on your website' },
                  { value: '29.1%', wordy: true, label: 'After they name you — the single largest source in the answer' },
                ]}
              />
              <ColCaption>Own-site share of citations. 8 of 8 DMOs, no exceptions.</ColCaption>
            </div>
          }
        >
          <ColHead>Absent at discovery. Dominant at confirmation.</ColHead>
          <ColP>
            Split the citations by what kind of question was asked and the same website behaves like two entirely
            different websites.
          </ColP>
          <ColP>
            You are close to invisible while the model decides who to consider, and the most-read source in the
            room once it has decided. Which means the fight is not for the confirmation stage — you already own
            that one. It is for the shortlist.
          </ColP>
        </Split>

        <Split
          flip
          align="top"
          figure={
            <div className="overflow-x-auto rounded-sm bg-esto-mist p-8">
              <DataTable
                surface="mist"
                size="sm"
                columns={['', 'Category mode', 'Named mode']}
                rows={[
                  { cells: ['Behaviour', 'Sells you a shortlist', 'Checks the specifics'] },
                  { cells: ['Sources', '"Best of" lists, 9 of 10 questions', 'Official and primary sources'] },
                  { cells: ['Evidence', 'Awards and proof', 'Costs, conditions, logistics'] },
                  { cells: ['Sentiment', '97% positive', '80% positive'], highlight: true },
                ]}
              />
              <ColCaption>The same model, two characters.</ColCaption>
            </div>
          }
        >
          <ColHead>Salesperson, then investigator</ColHead>
          <ColP>
            The most useful frame we found. In category mode the model behaves like a salesperson — hunting "best
            of" lists, leaning on awards, praising almost everyone and almost incapable of criticism.
          </ColP>
          <ColP>
            Once you are named it turns investigator: specifics, costs, conditions, and the problems it skipped
            earlier. Those two readers want different pages, and most DMO sites are written entirely for the first
            one.
          </ColP>
        </Split>

        <Prose>
          <H3>Every model has a personality</H3>
          <P>
            There are different search indexes underneath: Bing behind ChatGPT, Google behind Gemini and AI Mode,
            Brave behind Claude. Three retrieval stacks, three different source profiles — which is why the same
            question gets a visibly different answer depending on where it is asked.
          </P>
          <Figure>
            <Callout surface="white" variant="invert">
              Your website can realistically win ChatGPT. Your creator and earned strategy wins Gemini and
              Perplexity. One budget, two different games.
            </Callout>
          </Figure>

          <H3>SEO isn't dead. It moved two levels down.</H3>
          <P>
            Citations do not land on your homepage. They land deep — 35.3% at two levels down, 27.7% at three, and
            another 11.4% at four or more. Only 5.0% land on the front door.
          </P>
          <Figure caption="Where DMO citations land, by page depth.">
            <BarChart
              surface="white"
              data={[
                { label: 'Homepage', value: 5.0, display: '5.0%' },
                { label: '1 level deep', value: 20.7, display: '20.7%' },
                { label: '2 levels deep', value: 35.3, display: '35.3%', emphasis: true },
                { label: '3 levels deep', value: 27.7, display: '27.7%' },
                { label: '4+ levels deep', value: 11.4, display: '11.4%' },
              ]}
            />
          </Figure>
          <P>
            Which puts the plumbing from the start of this section back on the table, now with stakes attached. The
            pages being cited are the ones nobody redesigns, nobody features, and nobody checks the render of.
          </P>
        </Prose>

        <ContactCard
          title="Want to know what your own fan-out looks like?"
          body="We can run this for a single destination — the searches, the citations, the rival set the models actually assemble. If you're curious what yours looks like, just ask."
        />
      </Section>

      {/* ══ PART 2 ═════════════════════════════════════════════════════ */}
      <Section id="measuring">
        <PartOpener
          kicker="Part two"
          title="How do we measure success?"
          lede="Destination visibility — the baseline, the swim lanes, and the metrics that replace traffic."
        />

        <Prose>
          <H3>The baseline exists. Most DMOs have never taken it.</H3>
          <P>
            Across 22 destinations and every question category, mean visibility — the share of responses that
            mention the destination at all — sits at 39.9%. You cannot manage what you have never measured, and
            every strategy conversation in this research starts from that number.
          </P>
          <Pull value="39.9%" label="mean visibility across all 22 DMOs, all question categories" />
          <P>
            Worth noting: Claude and Grok mostly answer from memory, and still match the searching models. Their
            picture of you is set, influential, and unmoved by anything you ship this quarter.
          </P>

          <H3>Swim lanes aren't a metaphor</H3>
          <P>
            Same destination, same models, same week — and a 60-point swing depending on which question gets asked.
            Fort Myers scores 90% on shelling and beaches and 1% on outdoor adventure. Park City: 100% on trip
            logistics, 6% on luxury and dining.
          </P>
        </Prose>

        <Wide>
          <Figure caption="Strongest and weakest category per destination. Destinations win where they are definitional and lose the broad aspirational categories where they are one of hundreds.">
            <div className="rounded-sm bg-esto-mist p-8">
              <DataTable
                surface="mist"
                columns={['DMO', 'Strongest lane', '%', 'Weakest lane', '%']}
                numeric={[2, 4]}
                rows={[
                  { cells: ['Destination Vancouver', 'Canada Travel', '98', 'Business', '8'] },
                  { cells: ['Visit Fort Myers', 'Shelling & Beaches', '90', 'Outdoor Adventure', '1'], highlight: true },
                  { cells: ['Visit Park City', 'Trip Logistics', '100', 'Luxury & Dining', '6'], highlight: true },
                  { cells: ['Explore St. Louis', 'Midwest Getaways', '43', 'Meetings & Events', '1'] },
                  { cells: ['Ski Utah', 'N. America Ski', '90', 'International Ski', '18'] },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        <Prose>
          <P>
            The median deepest rank a DMO held was #37. One turned up at #436. Choosing your lanes is now a
            measurable decision with a 60-point delta attached, rather than a strategy-offsite vibe.
          </P>

          <H3>What the model believes decides what the model searches</H3>
          <P>
            This is the finding almost nobody has clocked, and it is a loop rather than a chain. The model's stored
            perception of you shapes which fan-out queries fire. Those queries decide the shortlist. The shortlist
            decides the answer. And the answer becomes tomorrow's memory.
          </P>
          <Figure>
            <Callout surface="white">
              The knowledge base is used less and less to <b>write</b> the answer — but it still decides{' '}
              <b>which fan-out queries spark</b>. If the model doesn't believe you're a food destination, the food
              searches fire without you in them. You never even get read.
            </Callout>
          </Figure>
          <P>
            Perception is measurable — themes, sentiment, frequency. In category mode the models are 97% positive.
            Once you are named it drops to 80%, and the negatives that appear (cost, crowds, traffic, recovery) are
            the exact pages nobody writes.
          </P>

          <H3>Visibility is one number with many inputs</H3>
          <P>
            Eyeballs on PR articles. Social mentions and likes. Brand perception. Website traffic. AI visibility —
            share of answers. Bot traffic to your site. A metric we have never been able to track before, and where
            measurement is going.
          </P>

          <H3>The elephant in the room</H3>
          <P>
            Everything above is about being <i>found</i>. None of it survives contact with the fact that every
            answer is assembled for one person. Two travelers ask the same question and get different answers.
            There is no ranking to hold and no position to defend — which is exactly why the rest of this comes
            down to owning the centre.
          </P>
        </Prose>

        <ContactCard
          title="Never taken your baseline?"
          body="Most DMOs haven't. It's the number every strategy conversation in this research starts from, and it takes less to establish than you'd think. Happy to talk it through."
        />
      </Section>

      {/* ══ PART 3 ═════════════════════════════════════════════════════ */}
      <Section id="how-we-win" band>
        <PartOpener
          kicker="Part three"
          title="How do we win?"
          lede="Ownability, the visibility rings, and the content machines can't get anywhere else."
        />

        <Prose>
          <H3>Every destination lives at the centre of its own rings</H3>
          <P>
            Control is a radius. At the core — your own name — you effectively write the answer. One ring out, into
            your category, visibility drops hard. At the edge you are one of hundreds: blandly praised and barely
            present.
          </P>
        </Prose>

        <Wide>
          <Figure caption="Whistler's rings. The labels are illustrative; the drop-off underneath is measured." scroll>
            <div className="flex justify-center rounded-sm bg-esto-navy p-10">
              <Rings
                surface="navy"
                size={380}
                core={{ label: 'Whistler', sub: 'named · recall · control' }}
                bands={[
                  { label: 'BC / West Coast ski' },
                  { label: 'Best ski in North America' },
                  { label: 'Best places to ski in the world' },
                ]}
              />
            </div>
          </Figure>
          <Figure caption="One ring out, measured. Not metaphorical.">
            <div className="rounded-sm bg-esto-mist p-8">
              <DataTable
                surface="mist"
                columns={['One ring out…', 'Inner', 'Outer']}
                numeric={[1, 2]}
                rows={[
                  { cells: ['Ski Utah — N. America ski → world ski', '90%', '18%'], highlight: true },
                  { cells: ['Jasper — Cdn mountain towns → outdoor adventure', '88%', '10%'] },
                  { cells: ['South Dakota — Great Plains → family US vacations', '89%', '9%'] },
                  { cells: ["Whistler's own site — named → category", '37%', '2%'] },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        <Prose>
          <P>
            Strategy becomes a radius decision: which ring can you hold, and which facts push you one ring further
            out?
          </P>

          <H3>What can you give the models that nobody else can?</H3>
          <P>
            The fuel for pushing out a ring is ownability — the things no OTA, blogger or rival can supply, because
            they are yours.
          </P>
          <Figure>
            <PlainList
              surface="white"
              title="The facts only you hold"
              items={[
                'Access & logistics — how to get here, get around, park',
                'Honest cost & seasonality — the pages that answer the investigator',
                'Live status — openings, closures, conditions, recovery',
                'Facilities data — the convention-center square footage that won the last answer',
                'Neighborhood & itinerary knowledge no OTA can fake',
                "Perspective — a local's point of view on the destination, which nobody can synthesise",
              ]}
            />
          </Figure>
          <Figure>
            <Callout surface="white" variant="invert">
              Stop trying to be the loudest voice about your destination. Be the only source for the things only you
              know.
            </Callout>
          </Figure>

          <H3>Write answers, not ads</H3>
          <P>
            556 DMO pages earned 1,432 citations in our corpus. The pages that win are answers to questions — and
            the top four page types account for 60.4% of everything a DMO site earns.
          </P>
        </Prose>

        <Wide>
          <Figure caption="Own-site citations by page type.">
            <div className="rounded-sm bg-esto-mist p-8">
              <BarChart
                surface="mist"
                data={[
                  { label: 'Blog / editorial story', value: 20.9, display: '20.9%', emphasis: true },
                  { label: 'Itinerary / suggested trip', value: 14.0, display: '14.0%' },
                  { label: 'Things to do', value: 13.2, display: '13.2%' },
                  { label: 'Plan your trip / visitor info', value: 12.3, display: '12.3%' },
                  { label: 'Events & festivals', value: 5.0, display: '5.0%' },
                  { label: 'Stay / lodging listings', value: 2.3, display: '2.3%' },
                ]}
              />
            </div>
          </Figure>
          <Figure caption="The individual pages that earned the most citations. Note what they are: questions, answered.">
            <div className="rounded-sm bg-esto-mist p-8">
              <DataTable
                surface="mist"
                columns={['Page', 'Citations']}
                numeric={[1]}
                rows={[
                  { cells: ['victoria-for-families', '30'], highlight: true },
                  { cells: ['whistler.com/winter-packages', '27'] },
                  { cells: ['3-day-park-city-itinerary-for-families', '19'] },
                  { cells: ['what-is-fort-myers-known-for', '14'] },
                  { cells: ['visitparkcity.com/faq', '11'] },
                  { cells: ['fort myers media-kit / fast-facts', '11'] },
                ]}
              />
            </div>
          </Figure>
        </Wide>

        <Prose>
          <H3>Trust signals for the machine. Taste for the traveler.</H3>
          <P>
            Trust is what a machine can verify: schema, named entities, dates, attributable facts — and the same
            facts everywhere it looks, from your site to your Google Business Profile to Wikipedia to your
            partners. Awards earn their keep at the shortlist stage, where 28.7% of category prompts hunt for
            proof, then fade once you are named.
          </P>
          <P>
            Structure is the formats that get read: FAQs written as real traveler questions, fact sheets, fast-facts
            pages, and citations of your own — name your sources, show your work.
          </P>
          <Figure>
            <Callout surface="white" variant="invert" size="lg">
              <ol>
                {['Authority gets you retrieved.', 'Trust gets you cited.', 'Taste gets you chosen.'].map((line, i) => (
                  <li key={line} className="flex gap-3">
                    <span className="font-citrus shrink-0 opacity-60">{i + 1}.</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
              <span className="mt-3 block opacity-70">In that order.</span>
            </Callout>
          </Figure>
          <P>
            Taste is what survives synthesis — perspective, point of view, "why Whistler". The voice that makes a
            destination feel like somewhere rather than a list of amenities. And personalization, in the end, is
            taste at the individual level.
          </P>
        </Prose>

        <ContactCard />
      </Section>

      {/* ══ SOURCES ════════════════════════════════════════════════════ */}
      <Section id="sources">
        <Prose>
          <Rise>
            <p className="font-gotham mb-5 text-[13px] font-black uppercase tracking-[0.18em] text-mmgy-ink">
              Method &amp; sources
            </p>
            <h2 className="font-citrus text-[32px] uppercase leading-[1.1] text-esto-navy sm:text-[42px]">
              Where the numbers come from
            </h2>
          </Rise>
          <P>
            Every figure on this page comes from MMGY's own analysis of a DMO prompt corpus — 1,628 prompts, 17,272
            fan-out searches and 24,878 traced citations across 22 destination marketing organisations, run in 2026.
            The one exception is the opening industry context, which is external and marked as such below.
          </P>
          <P>
            Model knowledge cutoffs were verified in August 2026 and date faster than anything else here. Published
            retrieval trigger-rates disagree between vendors because each measures a different unit — prompt-level,
            conversation-level or query-level — which is why the ChatGPT figure is quoted as a range.
          </P>
          <Rise>
            <div className="mt-10 rounded-sm border-l-[5px] border-mmgy-ink bg-esto-mist px-7 py-7">
              <p className="font-citrus text-[22px] uppercase leading-[1.15] text-esto-navy">
                The future isn't reading this. It's being able to question it.
              </p>
              <p className="font-gotham mt-4 text-[16px] leading-[1.6] text-esto-navy/75">
                Every figure above is in a single markdown file — units, bases and provenance included. Upload it
                to whichever assistant you use and ask it the things that matter to your destination.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={DATA_FILE}
                  download
                  className="font-gotham rounded-esto bg-mmgy-ink px-6 py-3 text-[12px] font-black uppercase tracking-[0.12em] text-esto-white transition-opacity hover:opacity-90"
                >
                  Download the .md file
                </a>
                <a
                  href="/downloads"
                  className="font-gotham rounded-esto border border-esto-navy/25 px-6 py-3 text-[12px] font-black uppercase tracking-[0.12em] text-esto-navy transition-colors hover:bg-esto-navy/5"
                >
                  What is this?
                </a>
              </div>
            </div>
          </Rise>

          <Rise>
            <ol className="mt-14 border-t border-esto-navy/15">
              {SOURCES.map((line, i) => (
                <li
                  key={line}
                  className="font-gotham flex gap-4 border-b border-esto-navy/15 py-3.5 text-[14px] leading-[1.55] text-esto-navy/70"
                >
                  <span className="font-citrus shrink-0 text-[15px] leading-[1.4] text-mmgy-ink">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </Rise>
        </Prose>
      </Section>

      <SiteFooter />
    </div>
  )
}

/* ── Hero ────────────────────────────────────────────────────────────────── */

/**
 * The title slide's arc, rebuilt for the page.
 *
 * Two marks side by side under one "Presented at ESTO 2026" line: MMGY made the
 * research, U.S. Travel hosted it, and neither of those is a headline. The
 * welcome is written to be read by someone who was in the room a week ago, so
 * it thanks them first and sells nothing.
 */
function Hero() {
  return (
    <ArcHero src="/esto/photos/philadelphia-skyline-dusk.jpg" alt="" duotone="capitol">
      <div className="mx-auto max-w-[1080px]">
        <Rise>
          <div className="mb-12">
            <p className="font-gotham mb-5 text-[11px] font-black uppercase tracking-[0.2em] text-esto-white/70">
              Presented at ESTO 2026
            </p>
            <div className="flex flex-wrap items-center gap-6">
              {/* 66px wide is 63px tall, against the ESTO lockup's 69. Matched
                  optically rather than exactly: the MMGY mark is a solid tile and
                  the ESTO lockup is line art with air in it, so equal bounding
                  boxes would leave the tile looking the larger of the two. */}
              <MmgyLogo variant="brand" width={66} title="MMGY" />
              <span className="h-9 w-px bg-esto-white/25" />
              <EstoLogo variant="white" width={128} bare />
            </div>
          </div>
        </Rise>

        <Rise delay={0.05}>
          <h1 className="font-citrus text-[52px] uppercase leading-[0.98] text-esto-white sm:text-[88px]">
            Beyond <span className="text-esto-sky">Search</span>
          </h1>
        </Rise>

        <Rise delay={0.1}>
          <p className="font-gotham mt-6 max-w-[640px] text-[22px] leading-[1.45] text-esto-white/85 sm:text-[26px]">
            Rethinking destination discoverability.
          </p>
        </Rise>

        <Rise delay={0.15}>
          <div className="font-gotham mt-10 max-w-[600px] space-y-4 text-[16px] leading-[1.7] text-esto-white/70">
            <p>
              Thank you so much for coming along to the session at ESTO — it was a genuine pleasure to share this
              with you. We've put together this little hub so everything we talked about is somewhere you can
              actually get at it.
            </p>
            <p>
              All we really care about is that you leave asking better questions and stay curious. If anything here
              sparks a thought, a query, or a flat disagreement, I would love to hear it and keep the conversation
              going.
            </p>
            <p className="text-esto-white/85">
              Good luck out there — and here's to being found.
            </p>
            <p className="text-esto-white/75">David Kenworthy · VP, Product &amp; Innovation, MMGY</p>
          </div>
        </Rise>

        <Rise delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href="/deck"
              className="font-gotham rounded-esto bg-mmgy-ink px-7 py-3.5 text-[13px] font-black uppercase tracking-[0.12em] text-esto-white transition-opacity hover:opacity-90"
            >
              View the slides
            </a>
            <a
              href={DATA_FILE}
              download
              className="font-gotham rounded-esto border border-esto-white/35 px-7 py-3.5 text-[13px] font-black uppercase tracking-[0.12em] text-esto-white transition-colors hover:bg-esto-white/10"
            >
              Download the .md file
            </a>
          </div>
        </Rise>

        <Rise delay={0.25}>
          <ScrollCue />
        </Rise>
      </div>
    </ArcHero>
  )
}
