/* ══════════════════════════════════════════════════════════════════════════
   EMAIL CAPTURE — the download gate

   There is no back end in this repo and there is not going to be one. The
   whole capture is a POST to a Google Apps Script web app, which appends a row
   to a Sheet. No keys, no build step, no service to keep alive.

   See `docs/email-capture-setup.md` for the twelve-line script and how to
   deploy it. Until the URL below is filled in, the form still works and still
   lets people download — it just stores nothing.
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * The Apps Script deployment URL. Looks like:
 * https://script.google.com/macros/s/AKfycb…/exec
 *
 * This ships in the client bundle and is therefore public. That is fine for
 * what it is — the worst anyone can do is append junk rows to a Sheet — but do
 * not reuse this endpoint for anything that matters.
 */
export const CAPTURE_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbx8bh7yeE0xtbK_BkppRhIxj2BWjQ9ZpUudio71n04dpsUcc000RBI6Y1Uqo5lwcyhM/exec'

/** Remembers that this browser has already given an address. */
const STORAGE_KEY = 'esto-download-email'

export function rememberedEmail(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    // Private mode, or storage blocked. Not a reason to break the page.
    return null
  }
}

export function remember(email: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, email)
  } catch {
    /* no-op */
  }
}

/** Good enough. Real validation is whether the address receives a reply. */
export function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

/**
 * Send the address, and never let the sending decide whether someone gets the
 * file.
 *
 * `no-cors` because Apps Script's redirect chain drops the CORS headers on a
 * normal JSON POST — the request arrives, we just cannot read the reply. Which
 * also means a failure here is invisible, and that is the right trade: the
 * download is the promise we made, the row in the Sheet is our convenience.
 * A text/plain content type keeps it a simple request, so there is no preflight
 * to fail either.
 */
export async function capture(email: string, source: string): Promise<void> {
  if (!CAPTURE_ENDPOINT) {
    // Loud rather than silent: an unconfigured endpoint that quietly discards
    // addresses is the failure that only shows up as an empty Sheet weeks
    // later, once the people who filled the form in are long gone.
    console.warn(
      '[email capture] CAPTURE_ENDPOINT is empty — this address was NOT stored. See docs/email-capture-setup.md',
      { email, source },
    )
    return
  }
  try {
    await fetch(CAPTURE_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        email: email.trim(),
        source,
        page: window.location.pathname,
        // Stamped client-side because Apps Script's clock is UTC and the sheet
        // is easier to read in the sender's own time.
        at: new Date().toISOString(),
      }),
    })
  } catch {
    /* Offline, blocked, ad-blocked. Swallowed on purpose — see above. */
  }
}
