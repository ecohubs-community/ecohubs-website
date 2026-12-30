# AGENTS.md — EcoHubs.community

This file orients AI coding assistants (Claude Code, Cursor, etc.) working in this repo. **Read this before making non-trivial changes.**

> **What this repo is:** the public marketing/explanation site for EcoHubs (Vision, RCOS Standard, Membership, FAQ, Blog, Contact). Membership data, governance, voting, and the RCOS Standard editor live in a **separate** product called **ecohubsOS** (`https://os.ecohubs.community`). This site posts applications into ecohubsOS; it no longer reads member data from it (the homepage constellation was removed in December 2026). Anything not user-facing on the public site does **not** belong here.

## Stack

- **SvelteKit** with **Svelte 5 (runes)** — `$state`, `$derived`, `$props`, `$effect`, snippets
- **Tailwind CSS v4** (configured via `@theme` in [`src/lib/styles/theme.css`](./src/lib/styles/theme.css))
- **TypeScript**
- **Adapter**: Vercel (with self-hosted Node also supported — see [`DEPLOYMENT.md`](./DEPLOYMENT.md))
- **Animations**: `motion` v12 — see [`src/lib/utils/scroll-animations.ts`](./src/lib/utils/scroll-animations.ts)
- **Forms**: `sveltekit-superforms` + Zod
- **i18n**: Paraglide (English; Spanish in progress)
- **Blog source**: Ghost (CMS) — local mdsvex content under `src/content/blog/` is legacy/fallback
- **Email**: Nodemailer (SMTP)
- **Newsletter**: Linkmonk (`/api/newsletter`)
- **Anti-bot**: Cloudflare Turnstile
- **Analytics**: GA4 (env-gated)

## Pages and routing

Public site lives under the `(web)` route group so it shares Navbar + Footer + the homepage layout. Routes:

| Route                        | File                                            | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                          | `src/routes/(web)/+page.svelte`                 | Homepage. Seven sections: hero, the problem, the vision, what we're building (the four purpose words), ways to take part, proof it's real (next event, latest post, partners), closing CTA. Everything else lives one level down                                                                                                                                                                                                                                                                                                                       |
| `/vision`                    | `src/routes/(web)/vision/+page.svelte`          | Vision page around "regenerative living as an ordinary choice": what ordinary would look like, why it is still rare, the four purpose words with their projects, what we mean by regenerative, how long it takes, three questions                                                                                                                                                                                                                                                                                                                      |
| `/ecosystem`                 | `src/routes/(web)/ecosystem/+page.svelte`       | Every project on one page, grouped by purpose word (accessible, resilient, replicable, ordinary), with EcoHub One and the network as a band under them. Each card links to its page and its tool                                                                                                                                                                                                                                                                                                                                                       |
| `/rcos`                      | `src/routes/(web)/rcos/+page.svelte`            | RCOS Standard page — failure modes, what-it-is/isn't, seven core layers, modules, comparisons, pilot, contribute, FAQ                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `/csi`                       | `src/routes/(web)/csi/+page.svelte`             | CSI (Community Suitability Index) page for `csi.ecohubs.community`, on the tool page template. Map hero, constraints, the three gates, seven domains, how to read a score, sources, personas, what-it-is/isn't, where it fits, FAQ                                                                                                                                                                                                                                                                                                                     |
| `/votecast`                  | `src/routes/(web)/votecast/+page.svelte`        | VoteCast page for `votecast.ecohubs.community`, on the tool page template. Interactive consent-ballot hero, why decisions break, six voting methods, decision lifecycle, the settings that decide fairness, personas, what-it-is/isn't, where it fits, FAQ                                                                                                                                                                                                                                                                                             |
| `/seeking`                   | `src/routes/(web)/seeking/+page.svelte`         | Seeking.Community page, for people who want to **join** a community rather than build one. The page the tool page template was drawn for (`design_files/tool-pages/`): example-match hero, what stops people, how it works, the ten intake questions, what comes back, what-it-is/isn't, where it fits, FAQ                                                                                                                                                                                                                                            |
| `/compass`                   | `src/routes/(web)/compass/+page.svelte`         | RCOS Compass page for `compass.ecohubs.community`, on the tool page template. Example-decision hero, where the rules live now, five steps, what you take away, who it is for, the pilot, where it fits, FAQ. Every "ask for access" button goes to `/contact?topic=compass`                                                                                                                                                                                                                                                                            |
| `/membership`                | `src/routes/(web)/membership/+page.svelte`      | Online Community page (nav label "Community"): what it gives and asks, how joining works, how to contribute and the step into the Organization, member quotes, six questions. Free, no paid tier                                                                                                                                                                                                                                                                                                                                                       |
| `/organization`              | `src/routes/(web)/organization/+page.svelte`    | EcoHubs Organization: members who take on a role (Admins and Stewards). What it asks and gives, how to become one, Member login                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `/about`, `/about/manifesto` | `src/routes/(web)/about/...`                    | Who is behind EcoHubs, work underway, partners, tech stance, roadmap; the manifesto as a reading page with the PDF                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `/ecohub-one`                | `src/routes/(web)/ecohub-one/+page.svelte`      | EcoHub One and its waitlist form on one page. `/join-the-waitlist` 301s here, keeping the query string                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/network`                   | `src/routes/(web)/network/+page.svelte`         | The EcoHubs Network: communities that help each other and share what they learn, how it would work, what makes an ecohub, how a community can join. Linked from the Network card on /ecosystem                                                                                                                                                                                                                                                                                                                                                         |
| `/faq`                       | `src/routes/(web)/faq/+page.svelte`             | **Canonical FAQ page**, 52 questions in six groups by reason for coming (`#basics #live #communities #join #trust #tools`). Its own `faq/data.ts` holds every shared answer once: /membership, /vision, /network and /ecohub-one read theirs with `pickFaq(id)`. The tool group, the duplicate checks and the old-anchor mapping are in `faq/tools.ts`, which only /faq imports, so a page that picks one answer doesn't download every tool's questions. Old `/faq#…` anchors are mapped to new ones on load. Only this route emits `FAQPage` JSON-LD |
| `/blog`, `/blog/[slug]`      | `src/routes/(web)/blog/...`                     | Ghost-backed blog                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `/join`                      | `src/routes/(web)/join/+page.svelte`            | Multi-step application form (`ApplicationForm.svelte`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `/contact`                   | `src/routes/(web)/contact/+page.svelte`         | Channels + `ContactForm.svelte`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `/privacy`, `/terms`         | `src/routes/(web)/{privacy,terms}/+page.svelte` | Legal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `/sitemap.xml`, `/feed.xml`  | `src/routes/{sitemap,feed}.xml/+server.ts`      | Generated                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

Per-page data (lists, FAQs, copy that's repeated or templated) lives in a sibling `data.ts`. Keep it that way — the Svelte file should stay focused on layout and reactive state.

## Design system

**Source of truth**: [`design_files/design system/Design System.html`](./design_files/design%20system/Design%20System.html). All token names, button shapes, type pairings, and the principles ("warm not bright", "pills not rectangles", "italics carry the feeling", "honest placeholders") come from there.

**Illustrations** follow [`design_files/illustrations/GUIDE.md`](./design_files/illustrations/GUIDE.md): cut paper, a fixed palette, a fixed meaning per motif (a dashed path is always the network). Read it before drawing one.

### Colors

Use the brand tokens — **never** ad-hoc `bg-[#…]` hex unless prototyping a one-off. The brand layer:

```
ecohubs-base   #fbfbf9   page bg
ecohubs-ivory  #f5f2ea   warm card / dark-text inverse
ecohubs-text   #1c1917   body text
ecohubs-primary #059669  emerald (links, active state, CTAs accents)
ecohubs-dark   #064e3b   primary button bg
ecohubs-deep   #0b2e24   dark sections, primary button :hover
ecohubs-accent #d97706   amber highlight (sparingly)
ecohubs-light  #a7f3d0
ecohubs-muted  #6b7265
```

Forest / Soil / Tide / Ember 50–900 ramps are also defined in `theme.css` for non-brand surfaces.

### Typography

```
font-serif    Pridi          display headings
font-story    Fraunces italic emotional accents inside Pridi headlines
body / sans   Inter          body, labels, body links
font-mono     JetBrains Mono kicker codes, RCOS layer cards, captions
```

Inter and JetBrains Mono are loaded once in [`src/app.html`](./src/app.html). Pridi/Fraunces come in via `theme.css`'s `@import`. **Don't add per-page `<link>` tags** for any of these.

### Buttons

- **Primary**: `px-7 py-3.5 bg-ecohubs-dark text-white rounded-full hover:bg-ecohubs-deep`
- **Secondary**: `px-7 py-3.5 bg-transparent border border-stone-300 text-stone-800 rounded-full hover:border-ecohubs-dark`
- **Tertiary** (in-line link): `text-ecohubs-dark border-b border-ecohubs-dark/40 hover:border-ecohubs-dark pb-1`

Always pill-shape (`rounded-full`). No `shadow-lg`, no hover lifts on buttons.

### Cards

`rounded-2xl` or `rounded-3xl`, `border border-stone-200/70` or `/80`, `bg-white` (foreground) or `bg-ecohubs-ivory` (warm). Shadow utility: `.soft-shadow` (defined in `layout.css`). Hover state: `hover:border-ecohubs-primary/50` — not shadow.

### Shared utility classes

All defined once in [`src/routes/layout.css`](./src/routes/layout.css):

`.kicker` · `.soft-shadow` · `.grain` · `.pulse-dot` · `.hairline` · `.drop-cap` · `.font-story` · `.font-mono`

Plus the FOUC guard for `[data-scroll-animate]`, `[data-scroll-stagger] > *`, `[data-hero-step]`. Don't redefine these in per-page `<style>` blocks.

### Animations

Three attribute-driven animation patterns:

- `data-hero-step="0.30"` — initial-load cascade (delay in seconds)
- `data-scroll-animate[="fade-up|fade-down|fade-left|fade-right|fade|scale|rotate"]` — fires once when in view
- `data-scroll-stagger` — staggers direct children when the parent enters

Marketing pages call `initScrollAnimations()` and `initStaggeredScrollAnimations()` in `onMount` after a `prefersReducedMotion()` short-circuit. Reuse this pattern; don't import `motion` directly in pages.

**The Learning Hub is the exception: pages under `src/routes/(web)/learn/` do not animate on scroll, and a new one should not start.** All 18 of them are plain; 11 of the 17 pages outside the hub animate. The two surfaces are doing different jobs — a landing page is being read once, in order, and the reveal is part of the argument, while a hub page is reference material somebody arrives at mid-problem, often from search, and frequently scrolls straight past the top of. Content that fades in as you hunt for it is an obstacle. Changing this is a hub-wide design decision, not something to fix one page at a time.

## Copy

[`VOICE_AND_TONE.md`](./VOICE_AND_TONE.md) is the source for how EcoHubs writes: names, US spelling, vocabulary, and the patterns that make copy read as machine-written. A visitor told us they nearly left within seconds because the site looked "too AI-made and corporate", so this is a rule, not a style preference.

- **After writing or changing any user-facing copy** — page markup, a `data.ts`, SEO titles and descriptions, emails, learning content — check the changed text against section 7 of the guide before committing. If the `no-ai-slop` skill is available, run it in **detect** mode on the changed copy and fix what it finds; otherwise go through the section 7 table and section 9 checklist by hand. Either way, run the grep in section 9 over the diff.
- **Report what you checked.** Say which patterns you found and fixed, and anything you left on purpose (a quoted story, a contrast the page needs).
- **Don't run the check over quoted speech.** Member and founder stories keep their own voice.
- **US English** for all copy. The site was converted from British spelling in December 2026; don't reintroduce _organisation_, _behaviour_, _programme_ and the like. Quoted speech, publication titles and organization names keep their own spelling.
- **EcoHubs** is one word, capital H. **ecohubsOS** is lowercase.

## SEO

Every page **must** use the [`SEO.svelte`](./src/lib/components/SEO.svelte) component (not raw `<svelte:head>`) so canonical, Open Graph, Twitter Card, Organization, WebSite, and BreadcrumbList JSON-LD all stay consistent.

```svelte
<SEO
	title="Page Title — EcoHubs"
	description="≤155 chars."
	ogImage="/og-{page}.jpg"
	breadcrumbs={[
		{ name: 'Home', url: 'https://ecohubs.community/' },
		{ name: '…', url: 'https://ecohubs.community/…' }
	]}
/>
```

**Tool share images** (`static/og-tool-*.jpg`, used by `/rcos`, `/csi`, `/votecast`, `/seeking` and `/compass`, and by the tool cards on `/ecosystem`) are screenshots of each tool's own homepage. Retake them with `pnpm share-images` (or `pnpm share-images rcos csi`) when a tool's homepage changes, look at them, and commit them. It needs the network and Playwright's chromium, so it is not part of the build.

`FAQPage` JSON-LD lives **only** on `/faq`. Per-page FAQ sections elsewhere are visible to humans but don't emit duplicate schema. Per-page FAQ sections link out via "See all questions →" → `/faq#…`.

### Discoverability files — keep these in sync

Adding a page is three edits, not one. A page missing from either file is a page search engines and AI assistants may never find.

- **New page** → add it to the `routes` array in [`sitemap.xml/+server.ts`](./src/routes/sitemap.xml/+server.ts) **and** to [`llms.txt/+server.ts`](./src/routes/llms.txt/+server.ts) (one line: link plus a sentence saying what it is). Three exceptions, all generated:
  - **Blog posts and tag archives** come from Ghost.
  - **`/learn` content entries** — every guide, lesson, topic, comparison, path and glossary term — come from the content index, filtered by `isIndexable()`.
  - **`/learn` section indexes** come from `LEARN_SECTIONS` in [`sections.ts`](./src/lib/learning/sections.ts), which both files read. Adding a nav section adds it to both; give it a sentence in `SECTION_BLURBS` or the spec fails.

  A **standalone** `/learn` page that is not a content entry and not a nav section — `/learn/how-this-is-written` is the only one — still has to be added to both files by hand. `llms.txt` used to be a static file listing three of the hub's ninety pages, which is why it is a route now.

- **Meaningful content change** → bump that route's `lastmod` to the date of the change. Cosmetic tweaks don't count.
- `lastmod` is the only hint here Google actually reads (`priority` and `changefreq` are ignored), and it only works while it stays truthful — never stamp it with the build date, or crawlers learn to ignore the field.
- A tag archive is `noindex` and stays out of the sitemap until it has `MIN_POSTS_FOR_INDEXABLE_TAG` posts (see [`blog.ts`](./src/lib/server/blog.ts)). One shared constant drives both, so they can't disagree — change it there, not in two places.
- **IndexNow** ([`indexnow.ts`](./src/lib/server/indexnow.ts)) pings Bing/Yandex/Seznam/Naver/Yep the moment a page changes. Ghost webhooks handle blog posts automatically. For a **static page** you added or meaningfully changed, ping it after deploy — the same trigger as bumping `lastmod`:
  ```bash
  pnpm indexnow --since 2026-12-11 --dry-run   # pages whose sitemap lastmod is on or after the date
  pnpm indexnow --since 2026-12-11 /old-page   # send them, plus a deleted or redirected page
  ```
  [`scripts/indexnow.ts`](./scripts/indexnow.ts) reads the live sitemap and calls IndexNow directly. It needs no secret: the IndexNow key is public by design (served at `/<key>.txt`, which the script checks first), and `INDEXNOW_WEBHOOK_TOKEN` only guards `/api/indexnow`. Submit deleted URLs too — a 404 tells them to drop it. Never bulk-submit the whole site; that is the sitemap's job, and the protocol explicitly discourages it. The key lives at `static/<key>.txt` and must match `INDEXNOW_KEY`.

## Learning Hub content

Content lives in `src/content/learning/**/*.md` — markdown with frontmatter, indexed at build time by [`src/lib/learning/index.ts`](./src/lib/learning/index.ts). There is no database.

- **Frontmatter is the schema.** Types in `learning/types.ts`; `learning/validate.ts` fails the build on a broken `guide:`, `terms:`, `topic:`, `related:` or path step. Fix the reference — do not weaken the validator.
- **No import block in content files.** `<Quick>`, `<Deep>`, `<Gloss>`, `<Callout>`, `<Sources>` are injected by the remark plugin in [`mdsvex.config.js`](./mdsvex.config.js). Adding a component means exporting it from `$lib/components/learning` **and** listing it in that plugin's `AUTO_IMPORT`.
- **Three depth layers.** `<Quick>` is a separate short version, the body is the standard read, `<Deep>` is additive detail. All three ship in the HTML; the switch only reduces what a _returning_ reader sees.
- **Depth is strictly additive — each level only ever adds.** `quick` → short version. `standard` → short version + body. `deep` → short version + body + detail. Nothing a reader has already seen disappears when they ask for more. If a new layer is added, it must obey this.
- **Never hide content by default.** Hiding is `html[data-depth=…]` set by the pre-paint script in `app.html`, and only from an explicitly stored choice. `getDepth()` returns `null` when unset for exactly this reason — a `|| 'standard'` fallback would hide the deep layer from Googlebot, which runs JS with empty storage. Same rule as the cookie banner and the hero cascade.
- **The hub is descriptive; RCOS is normative. What belongs in an [`<Rcos>`](./src/lib/components/learning/Rcos.svelte) card is the _attribution_, not the subject.** The rule is about voice, not topic: **"RCOS requires X", "the specification says MUST", a clause citation** — those go in a card, because a survey that quotes a standard as its own conclusion has become advocacy. The underlying practical point, written in the hub's own reporting voice (_what communities that handle this well do differently_, _the question worth asking on a visit_), belongs in the **body**, and needing RCOS to have thought of it first does not change that. Layer URLs come from [`learning/rcos.ts`](./src/lib/learning/rcos.ts), pinned to v0.1. **A section link needs the real heading `id`** — check it (`curl -sL <layer-url> | grep -o 'id="[0-9][^"]*"'`), never guess the slug; a summarising fetch got the format wrong once already. `pnpm links` checks `href="…"` too, so a card's citation is covered.
- **Inside a card, RFC 2119 keywords are the content — copy the level, not the gist.** RCOS distinguishes `MUST` from `MAY` deliberately, and a card that flattens the two reports a standard that does not exist. Three shapes to watch, each of which was got wrong once: a mandatory _outcome_ with an optional _menu_ ("elevated safeguards MUST be applied, which MAY include…" — the measures are choices); **"at minimum"**, which sets a floor, not a ceiling (four membership states must exist; a community may add more); and **"(if any)"** on a list item, which makes that item conditional while its neighbours are required. Cite the subclause (`§6.3.3`) rather than only the section, so the claim is checkable at the source.
- **`<Rcos>` is part of the deep layer, so it may not carry anything the article needs.** The test before writing one: if the point matters at standard depth, it belongs in the body, per the bullet above — at which point it is simply a better article. What is left for the card is the specification's own framing: which clause, how strictly it is worded, where to read it. A card that would leave a hole in the article if a reader never opened deep mode is written wrong.
- **Spelling is US English** (decided December 2026), as for the rest of the site — see [Copy](#copy). The hub was converted from British in one pass that same month, so _organization_, _behavior_, _program_ throughout. What stayed British on purpose: verbatim quotes, the official names of British bodies (the Sustainable Development Research Centre), and two **slugs** that predate the switch, `labour-credit` and `children-ageing-and-a-life` — renaming a slug breaks inbound links, so the page titles say _labor_ and _aging_ while the URLs do not. The same goes for quiz answer `id:`s (`ageing`, `neighbours`, `grazing-licence`), which are keys, not copy.
- **`isIndexable()` gates the sitemap and page meta**, so thin or draft content stays reachable but unindexed. Drafts must be filtered in **all six places**: route, listings, sitemap, search index, the rabbit-hole pool, and `llms.txt`.
- **All `localStorage` goes through `learning/storage.ts`** — versioned keys, every access wrapped, because storage throws in private mode.
- **Search is built from source markdown, not rendered HTML** ([`learning/search.ts`](./src/lib/learning/search.ts)). That is what makes it depth-blind: `<Deep>` text is findable by a reader who has never opened deep mode. The index is emitted as `/learn/search-index.json` and fetched **only** on `/learn/search` — never import it from a page.
- **Every learning page carries the section nav**: `<LearnRail>` on `lg` and up, `<LearnTabs>` (in the `/learn` layout) below it. A page that renders its own sidebar without the rail breaks the hub's navigation — the reason `/learn`, `/learn/topics` and the detail pages each had to be fixed once already.
- **The rail and header follow `design_files/learning-hub/`.** Its colours map onto existing tokens — active nav is `bg-ecohubs-ivory` + `text-ecohubs-dark` (_not_ dark-on-white), labels are `font-mono text-[10.5px] tracking-[0.18em]`, sub-lists get a left rule with an emerald accent on the current item. Header controls share `PILL` from `components/learning/pill.ts`.
- **Search lives in the rail as a field, not as a nav entry** — `LEARN_SECTIONS` deliberately omits it, and `activeSection('/learn/search')` returns `''` so nothing else lights up there. The tab row appends Search as its own tab.
- **Icons go through [`$lib/components/Icon.svelte`](./src/lib/components/Icon.svelte)**, never `@iconify/svelte` directly. It hands Iconify bundled data instead of a name, so icons render server-side and nothing is fetched from `api.iconify.design`. Only the tabler set is used. **After using a new icon, run `pnpm icons`** — `icons.spec.ts` fails the build if the bundle and the source disagree. Hand-written `<svg>` is for illustrations and diagrams, not icons.
- **Path progress is lesson progress.** Ticking a step on a path marks the underlying lesson read, so the path page, the guide rail and the hub cards are one fact rather than three tallies that can disagree. Paths carry optional `audience:`, `outcomes:` and `pairs:`; a step's description is the lesson's own `summary`, never a second copy.
- **Topics declare a `cluster:`** (`clusters.ts`), validated at build time — it places them on the knowledge map. The map's coordinates come from `layoutMap()` at build time, so `/learn/map` ships a finished SVG with real text and real links.
- **`CARD` sets no background on purpose.** Two background utilities in the same layer are ordered by Tailwind, not by the class attribute, so a card that asked for ivory silently rendered white. Every caller states its own `bg-*`.
- **Cards come from `components/learning/`** — `GuideCard` (featured / compact), `TopicCard`, `PathCard`, `TermCard` — and share `CARD`/`TAG`/`META` from `card.ts`. Don't hand-roll a fifth card shape.
- **Covers are motifs, not images.** A page with no `image:` gets one of six CSS motifs picked from its slug (`motif.ts`), so it always has a cover and neighbours differ. Set `image:` for real art — the validator then requires `imageAlt:` (write `imageAlt: ''` to declare it decorative).
- **No invented metrics.** There is no analytics on this site, so the hub ships _Most linked to_ — counted from `terms:`/`related:` — where the design says "Popular this week", and says so on the card.
- **`LEARN_SECTIONS` may only name routes that exist.** Everything is prerendered, so a link to a missing route fails the build rather than 404ing in production — which is how `/learn/search` announced itself.

## Guide downloads (generated artefacts)

Each guide can ship a full-guide PDF, a "Questions to ask on a visit" PDF and a cost model worksheet. They are **generated, committed files** under `static/downloads/`, listed on the guide page from `static/downloads/manifest.json`. The site is prerendered, so they must exist at build time.

```bash
pnpm downloads                    # every published guide
pnpm downloads <guide-slug>       # one
pnpm downloads --staged           # only guides whose staged content changed
```

- **Keep them in step with the content.** A committed PDF goes stale silently. `.githooks/pre-commit` runs `pnpm downloads --staged` and stages what changed, so an ordinary commit that edits a lesson also carries the regenerated PDF. `core.hooksPath` is set by `pnpm prepare`, so a fresh clone gets it. `SKIP_DOWNLOADS=1 git commit` bypasses it — use that for a work-in-progress commit, and regenerate before the PR.
- **What counts as related lives in `guidesToRebuild()`** in [`scripts/build-downloads.ts`](./scripts/build-downloads.ts), with tests. A guide's own file or a lesson under `lessons/<slug>/` affects only that guide; quizzes, glossary terms, the `(print)` routes, `cost.ts` and `questions.ts` end up in every PDF, so they rebuild all of them. **Add a path to `SHARED` when a new input starts appearing inside a download.**
- **Adding a new kind of download means adding its trigger too.** A generator with no matching pre-commit rule is a file that is wrong within a week. Extend `guidesToRebuild()` (and its spec) in the same change, and add the entry to the manifest so the guide page picks it up without hardcoding.
- **The PDFs are printed from `/print/<guide>` by headless Chrome**, never re-stated. That route group sets `csr = false`, and because every hub component renders in full on the server and only hides parts of itself after hydration, no-hydration _is_ the print form: all depth layers, quizzes as answer keys, the estimator's reference table. **If you make a component hide something before hydration, you have broken the PDF and the crawler at the same time.**
- **Nothing guide-specific is hardcoded.** Guides are discovered from the content directory; the visit questions are extracted from lessons by the callout convention `title="Take these with you"` (`learning/questions.ts`); a guide only gets a worksheet if a lesson uses `<CostEstimator>`. A second guide needs no code.
- **The worksheet ships formulas, not one example's answers**, and `scripts/worksheet.spec.ts` evaluates them against `estimate()`. A spreadsheet that disagreed with the site would be worse than none, because a reader would trust it more. **If the cost model changes, that spec is what catches the drift.**
- **`downloads.ts` is server-only.** It imports the manifest from `static/`; importing it from a component pulls that JSON into the browser bundle and broke the guide page once already.
- Playwright's chromium is needed once per machine: `npx playwright install chromium`.
- **`pnpm links` checks every external citation** in the hub (~50 URLs — `url:`, markdown links, and `href="…"` on components). Not in CI — it needs the network, so as a build gate it would fail because somebody else's server had a bad afternoon. Run it before a content release. It reports three outcomes, not two: **401, 403 and 429 mean a server refusing a script**, not a dead page (Twin Oaks, Fannie Mae and Wiley all block bots and are fine in a browser), so those are counted separately and do not fail the run. **Every other 4xx/5xx, and every request that fails outright, exits non-zero.** Redirects are reported rather than failed so you can check the citation still names the right publisher — that is how the Cohousing Association's move to `cohousingalliance.org` was caught.
- **A citation URL must be a public address, and `check-links.ts` enforces it at connection time.** Content arrives in pull requests, so without this a markdown file could point `pnpm links` at `169.254.169.254` or a loopback port on the machine of whoever runs it. Two halves, and **both are needed**: `validatingLookup()` is passed to `http.request` as its `lookup`, so it is the resolution the socket uses and a rebinding name server gets one answer rather than two; `assertRequestable()` covers IP literals, which never reach a lookup at all. That is also why the script uses `node:http` rather than `fetch` — `fetch` gives no way to own the lookup without adding undici. Redirects are followed by hand so every hop goes through both. Specs in `scripts/check-links.spec.ts`; **verify a change by planting a URL in a content file and running it**, which is how the literal-address gap was found.
- **Internal links need no such check.** Everything is prerendered, so a link to a missing route already fails `pnpm build`, naming the page that linked it.
- **`.githooks/pre-commit` also runs Prettier over the staged files**, because CI runs `prettier --check .` and content markdown is easy to forget. `pnpm lint` is the same check — run it before pushing if you bypassed the hook.

## External links

External `target="_blank"` links use `rel="noopener noreferrer"`. CTA-style external links (pill buttons, card links) opt out of the global underline+arrow with `class="no-external-decoration"` — see the rule in `theme.css`.

## ecohubsOS integration

- **Members**: the homepage members constellation and its `/api/public/members` call were removed in December 2026. Members sign in to ecohubsOS through the **Member login** link in the nav. **Don't reintroduce hard-coded placeholder members.**
- **Applications**: posted to `${ECOHUBSOS_API_URL}/api/public/applications` with `ECOHUBSOS_APPLICATIONS_API_KEY` from the `/join` form.

## What lives where

```
src/lib/components/
  Analytics.svelte           GA4 wrapper (env-gated)
  ApplicationForm.svelte     Multi-step Superforms application
  ContactForm.svelte         Contact form (Turnstile + SMTP)
  CookieConsent.svelte
  CaveatPanel.svelte         Dark "what we don't know" panel — /csi, /votecast, /seeking, /compass
  FaqAccordion.svelte        <details> FAQ list — /rcos, the tool pages (through ToolFaq), /membership, /vision, /network, /ecohub-one
  Footer.svelte
  Logo.svelte
  Navbar.svelte
  nav-data.ts                Nav menus, footer columns, Member login URL, active-section rules
  NavigationProgress.svelte
  NetworkCanvas.svelte       Subtle background canvas
  SEO.svelte                 Meta + canonical + JSON-LD
  SpamCheck.svelte           Turnstile for the signup forms; loads on first use. Server half: server/turnstile.ts

src/lib/components/sections/   Whole page sections shared between long pages.
  ClosingCta.svelte          Dark closing CTA — /rcos, /csi, /votecast, /seeking, /compass, /ecohub-one
  PositionTriptych.svelte    Three cards, middle flagged "you are here" — joined on /rcos, `variant="separate"` on the tool pages
  StanceColumns.svelte       Dark "what it is / what it isn't" — /rcos only
  StanceCards.svelte         Light "what it is / what it isn't" cards — the tool pages
  ToolHero.svelte            Tool page opening: breadcrumbs, kicker, h1, intro, buttons, promises, example on the right
  ToolFaq.svelte             Tool page questions: heading and "See all questions" left, answers right
```

The **tool pages** (`/seeking`, `/csi`, `/votecast`, `/compass`) share one template, drawn
for `/seeking` in `design_files/tool-pages/`: `ToolHero`, the tool's own sections, `StanceCards`,
`PositionTriptych variant="separate"`, `ToolFaq`, `ClosingCta`. A new tool page follows the same
order. `/rcos` is a standard, not a tool, and keeps its own layout.

Cross-page _content_ gets the same treatment: the partner list shown on `/`, `/about` and `/ecohub-one` lives once in
`src/lib/config/partners.ts`, and the topics a page can preset on `/contact?topic=` live once in
`src/lib/config/contact-topics.ts`, which the form and the endpoint both read.

Anything not in that list is either dead or should be reviewed before reuse.

When a section appears on a second page, move it into `components/sections/` and use
it in both places — don't copy the markup. Headlines stay per-page via snippets so
each page keeps its own emphasis.

## Conventions

- **Don't add new top-level components** unless three+ pages will use them. Inline first.
- **One `<h1>` per page**. Subsequent headers are `<h2>`/`<h3>`.
- **Image alt text** must describe the image, not its file name. Decorative images use `alt=""`.
- **Time-bound copy** ("week six in Ecuador", "Pilot active now", "since March 2026") should ideally live in `data.ts` — not in markup — so it can be rotated in one place.
- **Editing existing files > creating new files.** Prefer `Edit` over `Write`. Don't create README/docs unless asked.
- **No emojis in committed code or copy** unless the design explicitly calls for them.
- **Keep `data-*` content in `data.ts`**, not inline in markup, for any list of more than ~3 items.

## Things to avoid

- Don't add **DAO**, **EcoToken**, **Snapshot**, **Gnosis Safe**, or **on-chain governance** UI to this site. Those concerns live in ecohubsOS, not here.
- Don't add **placeholder/fake testimonials** or **invented members** to data files.
- Don't introduce **`hover:shadow-lg`** or **`hover:-translate-y-1`** on cards. Use `soft-shadow` static + border-color hover.
- Don't reintroduce **per-page `<svelte:head>` font links** — they're loaded once globally.
- Don't use **`<svelte:component>`** — it's deprecated in Svelte 5. Use `{@const Foo = thing.Component}` then `<Foo />`.

## Pre-merge checklist

Before opening a PR for non-trivial UI work:

- [ ] `pnpm check` passes (no new TS errors)
- [ ] All main routes (`/`, `/vision`, `/rcos`, `/csi`, `/votecast`, `/seeking`, `/compass`, `/membership`, `/faq`) return 200
- [ ] H1 count = 1 per page; no `<svelte:component>` introduced
- [ ] New pages emit `<SEO>` with `ogImage` + `breadcrumbs`
- [ ] New pages added to **both** `sitemap.xml/+server.ts` and `llms.txt/+server.ts` (learning content is generated into both); `lastmod` bumped on any page whose content meaningfully changed
- [ ] External `target="_blank"` links carry `rel="noopener noreferrer"`
- [ ] No new `bg-[#…]` hex unless you're prototyping; otherwise use a token
- [ ] No new commented-out blocks (use git history instead)
- [ ] Changed copy checked against `VOICE_AND_TONE.md` section 7 (US spelling, no AI-tell patterns)

## Reading order for new agents

1. This file
2. [`VOICE_AND_TONE.md`](./VOICE_AND_TONE.md) — before writing any copy
3. [`README.md`](./README.md) — project overview & how to run
4. [`design_files/design system/Design System.html`](./design_files/design%20system/Design%20System.html) — design tokens & principles
5. [`src/routes/(web)/+page.svelte`](<./src/routes/(web)/+page.svelte>) — current homepage idiom
6. [`src/lib/components/SEO.svelte`](./src/lib/components/SEO.svelte) — what every page emits
