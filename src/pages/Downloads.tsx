import { useEffect, useRef, useState } from 'react'
import { CONTACT_EMAIL, DATA_FILE, Prose, Rise, SiteFooter, SiteHeader } from '../site/Layout'
import { MmgyLogo } from '../components/kit/MmgyLogo'
import { capture, looksLikeEmail, remember, rememberedEmail } from '../site/emailCapture'

/**
 * The download page.
 *
 * The artefact here is a markdown file, and the framing matters more than the
 * button: handed a .md with no explanation most people will open it, find a
 * wall of tables, and close it. So the page says plainly that it is not for
 * reading — it is for uploading somewhere that can be asked questions.
 */
export default function Downloads() {
  useEffect(() => {
    document.title = 'Download the data — Beyond Search | MMGY'
  }, [])

  return (
    <div className="bg-esto-white">
      <SiteHeader />

      <div className="bg-esto-navy px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[820px]">
          <Rise>
            <p className="font-gotham mb-6 text-[12px] font-black uppercase tracking-[0.18em] text-esto-white/70">
              The raw research
            </p>
          </Rise>
          <Rise delay={0.05}>
            <h1 className="font-citrus text-[38px] uppercase leading-[1.05] text-esto-white sm:text-[62px]">
              The future isn't reading this.
              <br />
              It's being able to <span className="text-esto-sky">question</span> it.
            </h1>
          </Rise>
          <Rise delay={0.1}>
            <p className="font-gotham mt-8 max-w-[620px] text-[18px] leading-[1.65] text-esto-white/80">
              Every number behind this research is in a single markdown file. Take it, upload it to whichever
              assistant you already use, and ask it the things that actually matter to your destination.
            </p>
          </Rise>
          <Rise delay={0.15}>
            <DownloadGate />
          </Rise>
        </div>
      </div>

      <div className="px-5 py-20 sm:px-8 sm:py-28">
        <Prose>
          <Rise>
            <h2 className="font-citrus text-[28px] uppercase leading-[1.15] text-esto-navy sm:text-[34px]">
              It is not really meant for humans
            </h2>
            <p className="font-gotham mt-5 text-[17px] leading-[1.7] text-esto-navy/85">
              Open it and you'll find a wall of tables — every figure with its unit, its base and the section of
              the study it came from. That is deliberate. It's structured so a model can navigate it, not so a
              person can enjoy it.
            </p>
            <p className="font-gotham mt-5 text-[17px] leading-[1.7] text-esto-navy/85">
              The whole argument of this research is that the interesting questions are now the ones you ask of
              data rather than the ones you read off a slide. It seemed only fair to hand over the data and let you
              do exactly that.
            </p>
          </Rise>

          <Rise>
            <h2 className="font-citrus mt-16 text-[28px] uppercase leading-[1.15] text-esto-navy sm:text-[34px]">
              Things worth asking it
            </h2>
            <ul className="mt-6">
              {[
                'My destination is known for X but I want to be found for Y. What does this research say about how hard that is?',
                'Which of these findings apply to a meetings and conventions audience specifically?',
                'Build me a 90-day plan from the ownability and page-type sections.',
                'What would this predict about my rival set, and how would I test that myself?',
                'Where does this contradict conventional SEO advice, and where does it agree?',
              ].map((q, i) => (
                <li
                  key={q}
                  className="font-gotham flex gap-4 border-b border-esto-navy/12 py-4 text-[16px] leading-[1.55] text-esto-navy/80"
                >
                  <span className="font-citrus shrink-0 text-[17px] leading-[1.35] text-mmgy-ink">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>“{q}”</span>
                </li>
              ))}
            </ul>
          </Rise>

          <Rise>
            <h2 className="font-citrus mt-16 text-[28px] uppercase leading-[1.15] text-esto-navy sm:text-[34px]">
              What it can't tell you
            </h2>
            <p className="font-gotham mt-5 text-[17px] leading-[1.7] text-esto-navy/85">
              This is one corpus, run in 2026, across 22 North American DMOs. It's a measurement, not a forecast —
              model behaviour changes between releases, and the knowledge-cutoff table dates faster than anything
              else in the file. It won't hold all the answers, and it isn't trying to.
            </p>
            <p className="font-gotham mt-5 text-[17px] leading-[1.7] text-esto-navy/85">
              So if it raises something it can't settle — that's the good outcome. Send it to me.
            </p>
          </Rise>

          <Rise>
            <div className="mt-14 flex flex-col gap-6 rounded-sm bg-esto-mist px-8 py-10 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-5">
                <MmgyLogo variant="brand" width={44} title="" />
                <div>
                  <p className="font-gotham text-[16px] font-bold leading-tight text-esto-navy">David Kenworthy</p>
                  <p className="font-gotham mt-1 text-[14px] leading-tight text-esto-navy/75">
                    VP, Product &amp; Innovation, MMGY
                  </p>
                </div>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Beyond%20Search%20%E2%80%94%20a%20question%20about%20the%20data`}
                className="font-gotham shrink-0 rounded-esto bg-mmgy-ink px-7 py-3.5 text-center text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white transition-opacity hover:opacity-90"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </Rise>
        </Prose>
      </div>

      <SiteFooter />
    </div>
  )
}

/* ── The gate ────────────────────────────────────────────────────────────── */

/**
 * Ask for an address, then hand over the file.
 *
 * Three rules, in order of importance.
 *
 * The download always happens. If the address is malformed we say so before
 * sending, but once someone has typed something plausible the file is theirs —
 * a network failure, an ad blocker or an unconfigured endpoint must never be
 * the reason a person does not get what the page promised them.
 *
 * It only asks once per browser. Coming back for a second copy and being asked
 * to re-identify yourself is the kind of small insult that makes a page feel
 * like a lead form rather than a gift.
 *
 * And it is honest that it is soft. The file is at a public URL and always will
 * be — the research is about being machine-readable, and a hard gate would put
 * it beyond the reach of the very crawlers the study is about. This captures
 * the people happy to be captured. See docs/email-capture-setup.md.
 */
function DownloadGate() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(() => rememberedEmail() !== null)
  const linkRef = useRef<HTMLAnchorElement>(null)

  function start() {
    // A real anchor click, not `window.location = file`. Navigating the tab to
    // a text/markdown URL makes some browsers render it instead of saving it,
    // which is not what the button says it does.
    linkRef.current?.click()
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!looksLikeEmail(value)) {
      setError('That does not look like an email address.')
      return
    }
    setError('')
    remember(value)
    void capture(value, 'downloads-page')
    setDone(true)
    start()
  }

  return (
    <div className="mt-12">
      {/* The actual download, driven programmatically. Kept in the DOM rather
          than created on the fly so the URL is visible to anything reading the
          page — including, appropriately enough, a crawler. */}
      <a ref={linkRef} href={DATA_FILE} download className="sr-only" tabIndex={-1} aria-hidden="true">
        beyond-search-data.md
      </a>

      {done ? (
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={start}
            className="font-gotham rounded-esto bg-mmgy-ink px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white transition-opacity hover:opacity-90"
          >
            Download the .md file
          </button>
          <a
            href={DATA_FILE}
            target="_blank"
            rel="noreferrer"
            className="font-gotham rounded-esto border border-esto-white/30 px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white transition-colors hover:bg-esto-white/10"
          >
            Read it in the browser
          </a>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="max-w-[560px]">
          <label
            htmlFor="download-email"
            className="font-gotham block text-[13px] font-bold uppercase tracking-[0.14em] text-esto-white/70"
          >
            Your email, and the file is yours
          </label>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              id="download-email"
              type="email"
              value={email}
              onChange={e => {
                setEmail(e.target.value)
                if (error) setError('')
              }}
              placeholder="you@destination.com"
              autoComplete="email"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'download-email-error' : 'download-email-note'}
              className="font-gotham min-w-0 flex-1 rounded-esto border border-esto-white/30 bg-esto-white/10 px-6 py-3.5 text-[16px] text-esto-white placeholder:text-esto-white/65 focus:border-esto-sky focus:outline-none focus:ring-2 focus:ring-esto-sky/50"
            />
            <button
              type="submit"
              className="font-gotham shrink-0 rounded-esto bg-mmgy-ink px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-esto-white transition-opacity hover:opacity-90"
            >
              Get the file
            </button>
          </div>
          {error ? (
            <p id="download-email-error" role="alert" className="font-gotham mt-3 text-[14px] text-esto-white">
              {error}
            </p>
          ) : (
            <p id="download-email-note" className="font-gotham mt-3 text-[13px] leading-[1.5] text-esto-white/70">
              Only ever used to follow up about this research. No list, no newsletter, nobody else gets it.
            </p>
          )}
        </form>
      )}
    </div>
  )
}
