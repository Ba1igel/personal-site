## Exchange 7 — Deployment: a shortcut rejected, a blocked account, and tests that met the anti-bot check

**Prompt 1 (verbatim):**

> мб лучше через версель сделать деплой типо в инфинити надо ждать

*(maybe better to deploy on Vercel, on InfinityFree I have to wait)*

**AI response (summary of what it did, quotes verbatim):** Before answering, the AI searched the assignment PDF for the hosting rules and quoted them back:

> "Use InfinityFree hosting and a free InfinityFree subdomain."

It also pointed out a technical reason: the contact form runs on `contact.php`, and Vercel does not run PHP. **Decision: rejected** the shortcut, stayed on InfinityFree.

**Prompt 2 (verbatim):** after the File Manager showed an empty root and `Failed to create file: FTP login failed`:

> сам сделай все

*(do everything yourself)*

**AI response.** In the built-in browser the AI opened the hosting account page. Status was *Active*, but the page said:

> The hosting system needs to know whether it has permission to send emails to use all features. Please login to the control panel to approve or deny this.

It opened the Control Panel, which showed only an approve/disapprove page about e-mails. After the answer the panel loaded, the `htdocs/` folder appeared and the File Manager worked. The AI cannot choose files on the user's computer, so it packed `dist/` into one `site.zip` and opened the *Zip & Extract* upload; the author selected the file. It did not enter or store any password.

**Deployed tests, first run (output, shortened):**

```text
$ BASE_URL=https://baigel-projecto.free.nf npx playwright test --project=chrome-desktop --project=chrome-mobile
  12 failed
    T-18 … Expected value: 200  Received array: [301, 302, 307, 308]
    T-20 … Expected: 403  Received: 302
    T-22 … Expected: "nosniff"  Received: undefined
    T-01 … Expected pattern: /\/en\/$/  Received string: "https://baigel-projecto.free.nf/en/?i=1"
  42 passed
```

**AI analysis.** The AI checked the same URLs in a real browser before changing anything. `/en/` returned 200 with all security headers; `/private/salt.txt` ended on `errors.infinityfree.net/errors/403/` with status 403. So the site was correct. The failures came from InfinityFree's anti-bot page (a JavaScript check that sets a `__test` cookie and reloads with `?i=1`) and from InfinityFree turning 403 into a redirect to its own error page.

**First fix — partly wrong.** A global setup passed the check once and saved the cookie for all tests. The rerun still failed the same tests. The AI found that the cookie was saved but not accepted: it is tied to the browser's user agent, and the setup browser's user agent differed from the test projects'. **Corrected:** one cookie per browser project, with the same user agent and device. A third problem showed up in T-02: the saved state also held the language chosen on the setup visit, so `/` always opened English. **Corrected:** the setup clears `localStorage` and keeps only the cookie.

**Final run:**

```text
  1 flaky
    [chrome-desktop] › T-24 malformed #fragment does not break the page (review R-6)
  3 skipped
  54 passed (3.1m)
```

T-24 passed only on retry. The AI first recorded this as a hosting limitation. After the final upload the same test and T-15 were flaky again, so it looked closer at the failure: the request had `net::ERR_ABORTED`, meaning the browser itself cancelled the favicon request because the test was already opening the next page. T-15 also hit the 30 s test limit on the slow host (15 pages). **Corrected:** the error watcher ignores requests the browser cancels on leaving a page (missing files are still caught as HTTP ≥ 400), and deployed runs get a 90 s limit. Final run with retries switched off:

```text
  3 skipped
  55 passed (2.7m)
```

**What the author verified:** the live site in their own browser, and that `/private/` shows InfinityFree's 403 page.
