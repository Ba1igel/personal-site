# 8. Deployment and launch

## 8.1 Hosting

| Item | Value |
|---|---|
| Hosting | InfinityFree free plan (Apache, PHP 8), nothing bought |
| Public URL | https://baigel-projecto.free.nf (Kazakh `/kk/`, Russian `/ru/`, English `/en/`) |
| HTTPS | Free InfinityFree subdomains are already covered by InfinityFree's own certificate (the dashboard refuses a separate certificate for them); `.htaccess` redirects http → https |
| Upload method | InfinityFree File Manager (browser), "Zip & Extract" upload of one archive with the contents of `dist/`; no FTP password stored anywhere |
| Release | git tag `v1.0`, commit {{COMMIT}} |
| Launch date | 5 December 2026 |

## 8.2 Steps

1. Create an InfinityFree account and a hosting account with a free subdomain.
2. HTTPS: nothing to do for a free `*.free.nf` subdomain (covered by InfinityFree's certificate). Check that `https://<subdomain>/` opens before uploading `.htaccess`, otherwise the HTTPS redirect loops (risk R-06).
   Open the **Control Panel** once and answer its e-mail permission question. Until then the account is only half set up: the File Manager showed an empty root without `htdocs/` and failed with "FTP login failed" (seen on 3–5 December 2026).
3. Local: `npm run check` (all tests green), then `npm run build`.
4. Zip the *contents* of `dist/` (`index.html`, `assets/`, `photos/`, `.htaccess`, `contact.php`, `favicon.svg`, `private/.htaccess`) → *File Manager* → `htdocs/` → *Upload* → *Zip & Extract*. The default `index2.html` can stay: `.htaccess` sets `DirectoryIndex index.html`.
5. Open `https://<subdomain>/` and run the deployed-site tests:
   `BASE_URL=https://<subdomain> npx playwright test --project=chrome-desktop --project=chrome-mobile`
6. Screenshots of the live site: `node tools/screenshots.mjs https://<subdomain> deployed`.
7. Tag the release: `git tag -a v1.0 -m "TSIS #01 release"` and push the tag.

## 8.3 Launch evidence

Deployed on 5 December 2026 to https://baigel-projecto.free.nf.

| Check | Result |
|---|---|
| Deployed test run, Chrome desktop + mobile Chrome (`BASE_URL=https://baigel-projecto.free.nf`) | 54 passed, 1 flaky (T-24, passed on retry: one `favicon.svg` request failed on the free host), 3 skipped by design |
| T-18 HTTPS and http → https redirect | Pass |
| T-19 deep link after reload | Pass |
| T-20 `/private/` blocked | Pass: Apache answers 403, InfinityFree turns it into a redirect to `errors.infinityfree.net/errors/403/` |
| T-21 `contact.php` validation | Pass (GET → 405, invalid POST → 400) |
| T-22 security headers | Pass (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Content-Security-Policy: frame-ancestors 'none'`) |
| Console errors on the live pages | none |

Screenshots of the live site are in `docs/screenshots/deployed/` (desktop: Home EN, Projects RU, Education KK, Beyond code EN, Contact KK with validation errors, 404 RU; mobile: Home RU, menu KK, Contact EN).

The first deployed run failed 12 of 58 tests. The failures came from the hosting, not from the site: InfinityFree's anti-bot check answers a new visitor's first request with a JavaScript page that sets a `__test` cookie and reloads with `?i=1`. The fix is in the tests only (`tests/e2e/deployed-setup.ts`): before the run, each browser project passes the check once and saves the cookie. The cookie is tied to the browser's user agent, so one shared cookie was not enough. See AI evidence, exchange 7.

## 8.4 User testing

{{USER_TESTING}}

## 8.5 Hosting limitations

- Free InfinityFree servers can be slow and occasionally unavailable; there is no uptime guarantee (one asset request failed once during the deployed test run).
- InfinityFree replaces the site's own error responses (403) with a redirect to its error pages.
- InfinityFree shows a JavaScript/cookie anti-bot check to first-time visitors; tools without JavaScript (some link previews, `curl`) may receive that page instead of the site.
- The site does not use `mail()` (InfinityFree's free plan limits it, and e-mail would need extra setup), so form messages are read in the File Manager instead of arriving by e-mail.
- Inactive free accounts can be suspended; the site can be restored from the GitHub repository in minutes.
- No server-side rendering: visitors without JavaScript see only the `<noscript>` contact text.
