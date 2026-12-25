# Handover guide

Everything needed to carry on with the Skoenix Global website. Written on 25 December 2026.

## 1. Where things stand

| Item | State |
|---|---|
| Live site | https://skoenix.com, from the `main` branch |
| Alternative redesign | Finished and tested on the `rebuild-2026-12` branch. Not live |
| `skoenix.co.uk` | Redirects to `skoenix.com` |
| Email | `hello@skoenix.com` and `sam@skoenix.com`, on Zoho Mail |
| HTTPS | Failing with a certificate error when last checked on 24 December 2026. See section 8 |
| Contact form | Opens the visitor's email app. It does not send by itself |
| AI chat | Hidden on the live site. It only ran inside Claude. See section 7 |

**First jobs, in order**

1. Fix HTTPS (section 8). Visitors may see a security warning until this is done.
2. Confirm the Zoho plan. The trial was due to end around 24 December 2026, and email may stop without a plan.
3. Add the company's registered office address. UK companies must show it on their website, along with the registered name, number and place of registration, which are already there.
4. Publish a privacy notice. The footer says one is in preparation. The rebuild branch has a draft.
5. Decide what to do about ProcureBay (section 5).

## 2. Accounts you need

Access has to come from the owner. No passwords are stored here.

| Service | Used for |
|---|---|
| GitHub, repository `marfoky/skoenix-website` | Code and hosting |
| Cloudflare | Both domains and their DNS |
| Zoho Mail admin, mailadmin.zoho.uk | Email |

## 3. How the site works

It is one HTML page. The part of the address after `#` decides what is shown.

1. `index.html` loads `content.js`, which puts all the content in `window.SK`.
2. `app.js` reads the address, picks a page in `routes()`, and writes its HTML into `<main id="view">`.
3. `bindPage()` then switches on whatever that page needs: forms, tools, charts or animation.

| Address | Page | Where it is built in `app.js` |
|---|---|---|
| `#home` | Home | `pages.home` |
| `#services` | Services list | `pages.services` |
| `#data-ai`, `#technology`, `#talent`, `#advisory` | One service | `pages.service` |
| `#industries` | Industries | `pages.industries` |
| `#work` | Case study list with filter | `pages.work`, `bindWork` |
| `#case-...` | One case study with KPI chart | `pages.case`, `bindKpi` |
| `#insights` | Article list | `pages.insights` |
| `#article-...` | One article | `pages.article` |
| `#leadership` | Team | `pages.leadership` |
| `#careers`, `#contact` | Forms | `pages.careers`, `pages.contact`, `formHTML`, `bindForm` |
| `#tools` | Tools list | `pages.tools` |
| `#maturity` | Data maturity check | `pages.maturity`, `bindMaturity` |
| `#roi` | Reporting ROI estimator | `pages.roi`, `bindRoi` |
| `#demo` | Demo dashboard, sample data | `pages.demo`, `bindDemo` |

Moving backgrounds come from `startFlows`, `makeFlow` and `makeStream`. Counting numbers come from `countUps`. All of them stop for visitors who ask for reduced motion.

## 4. Common edits

**Run the site on your computer**

```
git clone https://github.com/marfoky/skoenix-website
cd skoenix-website
python3 -m http.server 8000
```

Open http://localhost:8000. Refresh after each change.

**Change words.** Most are in `content.js`. Headings and introductions for the home, leadership, careers and contact pages are in `pages` in `app.js`. The menu and footer are in `index.html`.

**Add an article.** Add an entry to `articles` in `content.js`. The `id` must start with `article-`. In `body`, a line starting `## ` is a heading and `- ` is a bullet.

```js
{ id: "article-your-topic", tag: "Data & AI", read: "5 min",
  title: "Title", dek: "One-line summary.",
  body: ["First paragraph.", "## A heading", "- A bullet"] },
```

The home page shows the first three articles in the list.

**Add a case study.** Copy an existing entry in `cases` and change every field. The `id` must start with `case-`, and `service` must match a service `name` exactly or the filter will miss it. In `kpi`, `series` holds 12 numbers, `go` is the position of the go-live month counting from 0, and `better` is `up` or `down`. To put it on the home page, change the three ids in `pages.home`.

**Change a team member.** Edit `team` in `content.js`. Portraits are square, 320 by 320 pixel JPEGs in the main folder. Get the person's agreement first.

**Add a service.** Add it to `services` in `content.js`, then to the footer in `index.html`. Layouts assume four, so check the services and home pages afterwards.

**Change colours or type.** Edit the variables at the top of `styles.css`. Each `light-dark(a, b)` value holds the light colour, then the dark one. The site follows the visitor's device setting, so check both. Fonts are loaded from Google Fonts in `index.html`.

**Change the contact email.** Set `EMAIL` near the top of `app.js`, and also search `app.js` for `hello@skoenix.com`, because the contact page contains it separately.

## 5. Content that needs care

- **Case studies are illustrative.** The projects and figures were written as examples. The note under each one is the constant `SAMPLE` in `app.js`. Replace the examples with real work when clients agree, and only then remove the note.
- **ProcureBay** appears by name in two case studies. If it is a real company, get its written permission or change the name.
- **Team claims** on the home page, such as £2.4m and 20%, come from team members' CVs and profiles. They describe individuals' earlier jobs, not Skoenix client results. Keep that distinction.
- **Harbourline Retail** in the demo dashboard is fictional and labelled as such.

## 6. Test before publishing

- [ ] Open every menu link, one service, one case study and one article.
- [ ] Look at the home, contact and demo pages at about 390 pixels wide. Nothing should scroll sideways.
- [ ] Open and use the phone menu.
- [ ] Look at the home page in both light and dark mode.
- [ ] Complete the maturity check, move the ROI sliders and change region in the demo.
- [ ] Submit the contact form empty, then filled in. An email draft to `hello@skoenix.com` should open.
- [ ] Open the browser console. There should be no errors.

**Publish**

1. Make a branch: `git checkout -b your-change`
2. Commit and push it, then open a pull request on GitHub.
3. Once the owner approves, merge into `main`.
4. Watch the Actions tab, then check https://skoenix.com in a private window.

**Undo.** Run `git revert <commit>` and push. The previous version returns within a few minutes.

With GitHub Desktop: choose **Fetch origin** and **Pull** before you start, then commit and **Push origin** when you finish.

## 7. Known limits and good next steps

- **Search engines.** Pages behind `#` share one address, so Google sees a single page. There is also no page description, sitemap or share image. The rebuild branch solves this with a real address for each page.
- **Forms.** To receive enquiries without relying on the visitor's email app, connect a form service or a small server function in `bindForm`. Update the privacy notice to name whoever handles the data.
- **AI assistant.** The code at the end of `app.js` uses `window.claude`, which exists only inside Claude. `STATIC` detects that it is missing and hides the chat. To run it publicly, put a small server function (a Cloudflare Worker, for example) between the site and an AI provider. Keep the key on the server, add a rate limit and a spending cap, and replace the `sample(...)` call in `ask()`. The instructions in `SYSTEM` can be reused.
- **Google Fonts.** The page asks Google for its fonts, which shares visitors' IP addresses with Google. Hosting the fonts here avoids that. The rebuild branch does so.

## 8. Domain, HTTPS and email

DNS is managed in Cloudflare. These records make the site and email work. Do not remove them.

**skoenix.com**

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| CNAME | www | marfoky.github.io |
| MX | @ | mx.zoho.uk (10), mx2.zoho.uk (20), mx3.zoho.uk (50) |
| TXT | @ | Zoho verification, and the SPF record `v=spf1 include:zohomailcloud.co.uk ~all` |
| TXT | zmail._domainkey | DKIM key from Zoho |
| TXT | _dmarc | DMARC policy, currently `p=none` |

Keep the A and `www` records on "DNS only" (grey cloud) while GitHub issues the certificate.

**skoenix.co.uk** has a proxied placeholder record and a redirect rule that sends every address to the same path on `skoenix.com`.

**Fix HTTPS**

1. In the repository, open **Settings**, then **Pages**.
2. Clear **Custom domain** and save. Type `skoenix.com` and save again. GitHub then requests a new certificate.
3. Wait for the page to say the certificate is ready. It can take up to a day.
4. Tick **Enforce HTTPS**.
5. Pull the repository afterwards, because GitHub may commit a change to `CNAME`. Make sure it still says `skoenix.com`.

**More sites later.** A new business can use a subdomain, such as `name.skoenix.com`, with its own repository and one new DNS record.

## 9. The rebuild branch

`rebuild-2026-12` is a complete redesign with 34 separate pages, search listing details, three more articles, a "How we work" page, a role brief builder, a draft privacy notice and self-hosted fonts.

View it without affecting the live site:

```
git fetch origin
git checkout rebuild-2026-12
python3 -m http.server 8000
```

Its source is in `src/`, and its own `README.md` explains how to build it. Useful pieces to bring across: the articles and questions in `src/extra.js`, the privacy notice in `src/build.js`, and the role brief builder in `src/site.js`.

Go back to the live version with `git checkout main`.

## 10. Starting a session with ChatGPT

Connect the repository through ChatGPT's GitHub connection or Codex. If it cannot reach the repository, upload the files. Then start with:

> This is the live website for Skoenix Global Ltd. Read README.md, AGENTS.md and HANDOVER.md first. Work on the version in `main`. Do not merge the `rebuild-2026-12` branch. Make changes on a new branch, tell me what you tested, and wait for my approval before anything goes live. My first task is: ...
