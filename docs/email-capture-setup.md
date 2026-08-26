# Email capture — setup

Fifteen minutes, no back end, no third-party service. Addresses land in a Google
Sheet you own.

## 1. Make the Sheet

Create a new Google Sheet called something like **Beyond Search — downloads**.
Put these four headers in row 1:

| A | B | C | D |
|---|---|---|---|
| Timestamp | Email | Source | Page |

## 2. Add the script

In that Sheet: **Extensions → Apps Script**. Delete whatever is in the editor and
paste this:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  var data = JSON.parse(e.postData.contents)
  sheet.appendRow([data.at || new Date(), data.email, data.source, data.page])
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON,
  )
}
```

Save it.

## 3. Deploy it

**Deploy → New deployment → (gear icon) Web app.**

| Field | Value |
|---|---|
| Description | anything |
| Execute as | **Me** |
| Who has access | **Anyone** |

"Anyone" is required — the browsers posting to it are not signed in to Google.
It does **not** make your Sheet public; it only allows the script to run.

Google will ask you to authorise it. It will warn that the app is unverified,
because you wrote it five minutes ago: **Advanced → Go to (project name)**.

Copy the **Web app URL**. It looks like
`https://script.google.com/macros/s/AKfycb…/exec`.

## 4. Paste it in

Open `src/site/emailCapture.ts` and set:

```ts
export const CAPTURE_ENDPOINT = 'https://script.google.com/macros/s/AKfycb…/exec'
```

Commit and push. Vercel redeploys, and the next download writes a row.

## 5. If you ever edit the script

This is the one that catches everyone. To keep the **same URL**:

**Deploy → Manage deployments → pencil icon → Version: New version → Deploy.**

If you use **New deployment** instead you get a *brand new URL*, the old one
keeps serving the old code, and the form carries on posting into the version you
thought you had just changed.

## 6. Check it

Submit the form on `/downloads` with your own address and watch the row appear.
If it does not:

- Re-deploy after any script edit, as a **new version** of the existing
  deployment (step 5). Apps Script serves the deployed version, not the saved
  one — this is the single most common cause.
- Confirm "Who has access" is **Anyone**, not "Anyone with a Google account".
- The browser console will show the POST as opaque with no readable status. That
  is expected, not an error.

## Things worth knowing

**The gate is soft.** The file sits at a public URL — `/beyond-search-data.md` —
so anyone who looks at the page source, or who was sent a direct link, can skip
the form. Making it a hard gate means moving the file behind a serverless
function that checks for a token, which is a different and larger job. For a
conference follow-up this is almost certainly the right trade: it captures the
people who are happy to be captured and does not punish the ones who are not.

**The endpoint is public.** It ships in the JavaScript bundle. Someone determined
could append junk rows. There is nothing sensitive behind it, but do not reuse
the same deployment for anything that matters.

**Tell people what you are doing with it.** The form says the address is only
used to follow up about the research. Keep that true, and keep it in step with
whatever MMGY's privacy notice says.
