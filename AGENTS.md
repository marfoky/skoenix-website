# Instructions for AI assistants

This repository is the live website of Skoenix Global Ltd, https://skoenix.com. Read `HANDOVER.md` before your first change.

## Decisions already made

- The site on `main` is the one the owner chose to keep. Improve it in place.
- The branch `rebuild-2026-12` holds a full alternative redesign. Do not merge it into `main` unless the owner asks. You may borrow individual pieces from it.
- The owner's title on the site is Senior Data Consultant.
- `skoenix.com` is the main domain. `skoenix.co.uk` redirects to it.
- The contact address is `hello@skoenix.com`.

## Hard rules

1. A push to `main` goes live. Work on a branch, and get the owner's approval before merging.
2. Never delete or change `CNAME` or `.nojekyll`.
3. This repository is served to the public. Never commit passwords, API keys, tokens, client data or private business plans.
4. Never put an AI provider's API key in `app.js` or any other browser file. Visitors can read it. See "AI assistant" in `HANDOVER.md`.
5. Do not invent clients, testimonials, results, qualifications or accreditations. Keep the "illustrative" label on every case study until the owner confirms the facts.
6. Change a team member's biography, role or photo only with that person's agreement.
7. Do not state a price, a guarantee or a legal claim that the owner has not approved.

## Code conventions

- Plain HTML, CSS and JavaScript. There is no framework, package manager or build step.
- Words belong in `content.js`. Layout belongs in `app.js`. Appearance belongs in `styles.css`.
- Use the CSS variables in `styles.css` instead of new hard-coded colours. The brand red is `#e63946`.
- Pass any text from `content.js` or a visitor through `esc()` before putting it into HTML.
- British English, sentence case, plain words.
- Respect `prefers-reduced-motion`, keep visible keyboard focus and keep form labels.

## Before you say a change is finished

Run `python3 -m http.server 8000`, open http://localhost:8000 and work through "Test before publishing" in `HANDOVER.md`. Say which checks you ran and which you could not run.
