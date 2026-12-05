# 6. Security and dependability review

Threat model (small, because there is no login): the site is public and read-only except for the contact form. Assets worth protecting: visitors' messages, the author's hosting and GitHub accounts, the site's integrity and availability. Attackers considered: spam bots, curious visitors probing URLs, a malicious site trying to frame the page or post to the form, and leaked secrets in a public repository.

| Area | Control | Evidence |
|---|---|---|
| HTTPS | `.htaccess` redirects `http://` to `https://` (InfinityFree's proxy-aware rule); free SSL certificate for the subdomain | T-18 on the deployed site |
| Input validation | Same limits in the browser (`validation.ts`) and the server (`contact.php`); server trims, removes control characters, checks lengths in characters (UTF-8), JSON only, body ≤ 8 kB | U-12…U-16, T-09, T-21 |
| Output encoding / XSS | React escapes all text; no `dangerouslySetInnerHTML`; messages are stored as JSON, never shown on a web page; CSP `script-src 'self'`, no inline scripts | T-16, code search |
| Cross-site requests | `contact.php` rejects requests whose `Origin` is another host (403); only POST (405 otherwise) | T-21 |
| Spam / abuse | Honeypot field; rate limit 3 messages per 10-minute window per visitor; visitor identified by HMAC-SHA-256 of the IP with a server-side random secret and the window number, so a code is useless after its window; counters of old windows dropped on every request; secret created with an exclusive create and checked (64 hex characters) before use; file lock against races | code review (agent review R-1, R-3), T-11 (429 message) |
| Data protection | Messages, salt and rate data in `private/`, blocked twice (rewrite rule + `Require all denied`); no IP stored with messages; deleted within 30 days (author's procedure) | T-20 |
| Clickjacking, MIME sniffing, downgrade | `X-Frame-Options: DENY` and CSP header `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS `max-age=86400` (short on purpose: a lapsed free certificate must not lock visitors out) | T-22 |
| Secret handling | No secrets needed by the code; `.gitignore` covers `.env*`, `private/*.json(l)`, `salt.txt`, `tools/submission.json`; no passwords in the submission | repository check |
| Third parties | No CDNs, fonts, analytics; CSP `default-src 'self'` | T-15 (no external requests) |
| Authentication | Not used (DD-05); nothing private on the site | — |
| Error disclosure | `contact.php` turns off `display_errors`, so a failing file operation never prints server paths into the answer (agent review R-5) | code review |
| Graceful failure | Network/server errors give a translated message and a Telegram link; unknown URLs give a translated 404 marked `noindex`; a malformed `#` link no longer breaks the page (T-24); without JavaScript a `<noscript>` text gives contacts in three languages; animations work without IntersectionObserver | T-11, T-13 |
| Dependencies | 4 direct runtime dependencies, versions pinned, `package-lock.json` committed; `npm audit` run before release | 08-deployment.md |
| Backup of source files | Source in GitHub (remote) and on the laptop; release tag `v1.0`; `dist/` can be rebuilt with `npm run build`; messages can be downloaded from the File Manager | 08-deployment.md |
| Account security | Unique passwords and 2FA on GitHub and Telegram; FTP not used; hosting password never written in files or the report | author's checklist |

Known residual risks: `style-src 'unsafe-inline'` is needed by the UI components (tested in 7.3, R-8); if InfinityFree's proxy hides the visitor's address in `REMOTE_ADDR`, all visitors share one rate-limit bucket (R-4, checked after deployment); InfinityFree free hosting has no SLA and may be slow or briefly unavailable; the anti-bot page of the host needs JavaScript and cookies; rate limiting by IP can be bypassed by a botnet (acceptable for a personal site, the honeypot and limits only reduce noise); the author must remember to delete old messages.
