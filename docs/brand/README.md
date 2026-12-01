# Brand

> **Brandbook, proposed (2026-12-01).** Every decision below is *Proposed,
> needs owner approval*. Rule applied throughout: the shipped app is the
> default. Where sources conflicted, this book adopts what the live app
> uses and says so; where nothing was decided it gives a recommendation
> with reasons. No asset or code file was changed.

## Decisions

Alternatives are the options still on the table; "retire" means the item
is dropped from the brand.

| # | Decision | Recommendation, with reasons | Alternatives | Status |
| --- | --- | --- | --- | --- |
| 1 | Name and spelling | **Paneloom**, one word, capital P. Locked 2026-09-14; it is the page title and the header text in the live app, and `paneloom.com` is registered. | None. | Proposed, needs owner approval |
| 2 | Trademark clearance | Search USPTO, EUIPO, WIPO Global Brand Database and the store catalogues before any store submission and before any ™ or ® use. The repo holds no clearance record, only a domain registration check. | Submit without a search and accept the risk (this market already has lab brands: see the Invitro entry in [Names considered](#names-considered)). | Proposed, needs owner approval |
| 3 | In-app tagline | Keep the shipped sidebar lines, *Your results. Your history. In your browser.* It is live, and each claim is true by default. | Drop the tagline from the app. | Proposed, needs owner approval |
| 4 | Storefront tagline | *Your bloodwork history, woven into one timeline.* It states the purpose (ADR-0023) and carries the weave metaphor behind the name. Retire *Track today. See tomorrow.* ("See tomorrow" implies prediction, which the product avoids) and *No accounts. No server. No medical advice.* (opt-in sign-in now exists). | *Your results. Your history.* alone. | Proposed, needs owner approval |
| 5 | Store titles | App Store name `Paneloom`, subtitle `Your bloodwork, across labs`; Play title `Paneloom: Blood Test Tracker`. Both descriptive, neither implies a lab or a diagnosis. See [Store titles](#store-titles-and-taglines). Needed only when a mobile app exists. | Subtitle `Blood-test history, one view`. | Proposed, needs owner approval |
| 6 | Privacy wording | Say *local by default* and name the three ways data can leave: a share link, the opt-in NLM name lookup (names, never values), the opt-in cloud copy. Retire *no server*, *zero server transmission* and *nothing ever leaves*: the app owns a Worker, and the live copy says more than the key principle in `CLAUDE.md` allows. | Keep the absolute claims. | Proposed, needs owner approval |
| 7 | Web-font delivery | Self-host Manrope. `web/index.html` loads it from Google Fonts, so every visit sends a request to Google, which the privacy copy and `CLAUDE.md`'s list of network calls do not mention. | Keep Google Fonts and add it to the disclosed calls. | Proposed, needs owner approval |
| 8 | Wordmark | Live text: Manrope 700, navy, one colour, as the app sets it. Retire the two-tone "loom" and the raster lockups for production use (unidentified typeface; the knot is the only vector asset). | Two-tone wordmark; adopt the raster lettering. | Proposed, needs owner approval |
| 9 | Master mark and variants | One master, [`paneloom-mark.svg`](paneloom-mark.svg), one variant (full colour, light ground). Store icons place it on a white ground. No reversed variant until one is drawn: the navy bands vanish on navy. | Draw a reversed mark first, then allow a navy ground. | Proposed, needs owner approval |
| 10 | Clear space and minimum size | Clear space is at least one quarter of the mark's width on every side. Minimum: 16 px mark alone (browser-tab size, where it already ships), 24 px mark in a lockup (the app uses 26). Not yet checked visually at 16 px. | Looser or tighter fractions; a larger minimum. | Proposed, needs owner approval |
| 11 | Palette | The five colours in the mark, plus the UI tokens in the style guide. The `#188490` in an `index.css` comment is not a brand colour: it is in neither the mark nor any token, and commit `220bc00` records that the sampled teal failed contrast, so the accent is `#14757e`. | Add `#188490` as a sixth brand colour (not used anywhere). | Proposed, needs owner approval |
| 12 | Red and droplets | Resolved by the app. Red is not a brand colour. It appears as the status family (out of range, errors, destructive actions) and as the rose, crimson and maroon identity tints of three panels and the Lipid Transport label. Droplets appear only as in-product line icons (four places), never in the logo, store graphics or marketing. | Remove red tints and droplet icons from the app. | Proposed, needs owner approval |
| 13 | Colour in text | Navy for text; the brand teals never for text (2.6 to 3.9:1 on white); the darker accent, primary and link roles for teal text. A status dot never carries meaning alone. | None needed. | Proposed, needs owner approval |
| 14 | Iconography and artwork | `lucide-react` line icons plus a few custom icons drawn to the same stroke; artwork may illustrate but never encode a quantity (ADR-0022). Confirm the rights to the generated artwork before commercial release. | Commission original icons and artwork. | Proposed, needs owner approval |
| 15 | Voice and capitalisation | Calm, plain, exact. Title Case for the ten section names and panel names; sentence case for actions, labels, descriptions and errors (the dominant shipped pattern). Errors say what happened, what is safe, what to do. | Title Case throughout; a warmer, more conversational register. | Proposed, needs owner approval |
| 16 | Disclaimer | One standard text, in the footer, Get Started and store listings (wording in [Legal](#legal)). None is shown in the live app today, although ADR-0023 expects "consult a specialist" wording. | Per-feature wording only. | Proposed, needs owner approval |
| 17 | Repository licence | Decide it. `LICENSE` is "All rights reserved" with an unfilled `<YEAR>`, while `CLAUDE.md`, the landing concept and the site guide describe the project as open source. A public repo with no open-source licence is not open source. | Adopt an open-source licence, or stop saying "open source". | Proposed, needs owner approval |
| 18 | Store assets | Icons on a white ground; screenshots from sample data only; specs and folders as in [Store asset specs](#store-asset-specs). | Navy ground after decision 9. | Proposed, needs owner approval |

## Section-local glossary

- **Mark** — the graphic-only identity element. Its source of truth is
  [`paneloom-mark.svg`](paneloom-mark.svg).
- **Wordmark** — text-only logo (the product's name set in a
  chosen typeface).
- **Logo** — full lockup of mark + wordmark.
- **Application** — the mark used inside another artifact (a
  favicon, an app icon, a splash screen). Lives with the
  platform that consumes it.
- **Variant** — alternate treatment of the same application
  (e.g. light/dark favicon).

This file owns identity and spirit.
[`../ui-ux/style-guide.md`](../ui-ux/style-guide.md) is the design system
that applies it: UI colour tokens, type scale, shape, components and
interaction patterns. Values are defined once, there.

## Name and meaning

**Paneloom** — panel plus loom: the monitoring panels the product is
organized around, and the weaving of readings from different laboratories,
units and years into one comparable series. Decision 1.

- Write it as one word with a capital P.
- Production URL: `paneloom.com`, registered 2026-09-09.
  `blood.isayenko.net` is retired and no longer served;
  `www.paneloom.com` does not resolve. `paneloom.app` / `.net` were
  unregistered on 2026-09-08; only `.com` is in
  [`budget.md`](../business/budget.md).
- `project-bloodtests-v3` is the repository name, not the product name.
  The page title was "Blood Tests Viewer" until 2026-09-10.

**What it is.** A browser-based blood-test tracker that keeps a
longitudinal, cross-laboratory history and organizes it into condition-based
monitoring panels. It supports understanding and preparing for a
conversation with a specialist. It is not a laboratory, a diagnostic
service or medical advice. Purpose, audience and clinical boundary:
[ADR-0023](../tech/decisions/adr-0023-product-purpose-and-clinical-boundary.md)
and [`../product/README.md`](../product/README.md).

**Audience.** The author and family first; then anyone who gets bloodwork
across several laboratories and wants to own the history
([`../business/README.md`](../business/README.md)).

**Character.** Flat, geometric, calm; clinical without being cold, and
deliberately not looking like a laboratory or a diagnosis.

## Store titles and taglines

No store record exists yet for Paneloom (checked 2026-11-29 in the
project-meta release hub), and the mobile app is not built. These are
proposals for when it is (decisions 3 to 6). Limits are the stores' own at
the time of writing; re-check at submission.

| Where | Limit | Proposed text | Length |
| --- | --- | --- | --- |
| In-app tagline (shipped) | none | *Your results. Your history. In your browser.* | three lines |
| Storefront tagline | none | *Your bloodwork history, woven into one timeline.* | 48 |
| App Store name | 30 | `Paneloom` | 8 |
| App Store subtitle | 30 | `Your bloodwork, across labs` | 27 |
| Play title | 30 | `Paneloom: Blood Test Tracker` | 28 |
| Play short description | 80 | `Keep every lab's blood-test results in one timeline. Local by default.` | 70 |

- "In your browser" holds for the web app only. A mobile app needs its own
  third line, for example *On your device*; that wording is not decided.
- Listings use no claim the app does not meet: no "diagnose", "detect",
  "predict" or "AI-powered", and no "private" without "by default".
- The long description should follow the three pillars in ADR-0023 and
  carry the [disclaimer](#legal).

## Logo and icon

### Master files

| File | Role |
| --- | --- |
| [`paneloom-mark.svg`](paneloom-mark.svg) | master mark: 100×100 view box, transparent background, five flat colours, no embedded raster |
| `web/public/brand/paneloom-mark.svg` | in-app copy (identical) |
| `web/public/favicon.svg` | favicon copy (identical) |
| `web/public/favicon.png` | 32×32 PNG fallback, with alpha |
| `web/public/apple-touch-icon.png` | 180×180 PNG, with alpha |
| [`logo-woven-knot.png`](logo-woven-knot.png) | the raster original the mark was redrawn from; reference only |

The mark is the **woven knot**, chosen 2026-09-10: two navy bands woven
through two teal bands, drawn as four rotated copies of one arm and stub.

### Lockup

Horizontal: mark left of the wordmark, "Paneloom" as live text (decision 8).

| In the app | Value |
| --- | --- |
| Mark size | 26×26 px |
| Gap to wordmark | 8 px |
| Wordmark | Manrope 700, 19 px, letter-spacing −0.2 px, navy |
| Behaviour | links to Monitoring Panels; the sidebar collapses to the mark alone |

### Clear space and minimum size

Proposed (decision 10), not yet checked visually at the smallest size:

- Clear space: at least one quarter of the mark's width on every side
  (6.5 px around the 26 px app mark).
- Minimum: mark alone 16 px; mark with wordmark 24 px mark height.
- In the app the mark sits on white (sidebar) or the near-white page ground
  (phone nav): the only grounds it has been shipped on.

### Usage rules

- Start from `paneloom-mark.svg`. After changing it, update both copies and
  regenerate the two PNG icons.
- The favicon and touch icon are cached for a year (`web/public/_headers`):
  new artwork needs a new filename, referenced from `web/index.html`.
- Next to the visible name the mark is decorative (empty `alt`); the link
  around both carries the label "Paneloom, go to Monitoring Panels".
- Browser theme colour is `#062a4f`.

| Do | Don't |
| --- | --- |
| Use the SVG mark as drawn, on a light ground | Recolour it, add gradients, shadows or outlines |
| Set the name as live text beside it | Trace the raster lettering, or split or respell the name |
| Keep the clear space around it | Crop it, rotate it, or stretch it unevenly |
| Use the white-ground version for store icons | Put it on navy or a photograph (no reversed variant exists) |
| Keep the three copies identical | Edit one copy alone |

## Colour

Five colours, fixed by the redraw of the mark. Token names are the app's
(`web/src/styles/index.css`, exposed through `web/src/styles/tokens.ts`);
roles, tints and status values are in the
[style guide](../ui-ux/style-guide.md#color).

| Colour | Hex | In the mark | Token |
| --- | --- | --- | --- |
| Deep navy (dominant, ink) | `#062A4F` | two arms, one stub | `--navy`, `--text` |
| Teal | `#3EB0B0` | one arm | `--brand-teal` |
| Deep teal | `#2A9EA4` | one arm | `--brand-teal-deep` |
| Mid blue-teal | `#1F8D9A` | two stubs | none |
| Dark blue-teal | `#0D768F` | one stub | none |

Text-safe roles used for teal text and controls: `--accent` `#14757e`,
`--primary` `#0e5a66`, `--link` `#137a7f`. Grounds: `--surface-page`
`#f6f9fa`, `--surface` `#ffffff`.

### Contrast on white (WCAG 2.2 ratios, calculated)

| Pair | Ratio | Use |
| --- | --- | --- |
| Navy `#062A4F` | 14.5 | all text; 13.7 on the page ground |
| `--accent` `#14757e` | 5.4 | teal text, selection, focus rings (AA) |
| `--link` `#137a7f` | 5.1 | links (AA) |
| White on `--primary` `#0e5a66` | 7.9 | primary button |
| `--text-muted` `#5a7189` | 5.1 | secondary text; 4.8 on the page ground |
| Dark blue-teal `#0D768F` | 5.2 | meets AA, but is not a text token |
| Mid blue-teal `#1F8D9A` | 3.9 | graphics only |
| Deep teal `#2A9EA4` | 3.2 | graphics, active-tab underline; not text |
| Teal `#3EB0B0` | 2.6 | graphics only; below the 3:1 graphic minimum on white |
| `#188490` (not a brand colour) | 4.4 | just under AA for small text |

### Rules

- Navy is dominant; teals are accents and the mark.
- The brand teals are never body or label text. Where teal text is needed
  use `--accent`, `--primary` or `--link`.
- **Red is not a brand colour** (decision 12). The soft status family
  carries *in range*, *borderline*, *out of range* and *not tested*, plus
  errors and destructive actions. Panel identity tints (including rose and
  crimson for Cardiovascular Risk, Anemia and Hematology) are
  navigation colours, not status; they are shipped and stay.
- A status dot is never the only signal: pair it with a label or a tint
  and text in the `-text` colour. On white the dots measure 2.1 to 3.6:1.
- The unlisted `#188490` is not used (decision 11). The comment that names
  it in `index.css` should read "the sampled teal"; that is a code edit.
- The [landing concept](landing-concept.png) adds near-white grounds and
  soft mint gradients; the app already has `--surface-mint` for the
  header glow. No other exact values are fixed.

## Typography

| Role | Family | Status |
| --- | --- | --- |
| Interface and wordmark | Manrope 400 / 500 / 600 / 700 | in use |
| Fallback | `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` | in use |
| Codes, formulas, units | `monospace` (`ui-monospace, Menlo, Consolas` in one view) | in use |

- Scale, weights and spacing: [style guide, Typography](../ui-ux/style-guide.md#typography).
- Numbers: adaptive precision, and the lab's printed digits wherever a
  value is checked against paper ([style guide, Numbers](../ui-ux/style-guide.md#numbers)).
- Generated lockups used a geometric sans with rounded terminals whose
  face was never identified; they are history, not a type spec.
- **Licence.** Manrope is released under the SIL Open Font License 1.1
  (`google/fonts`, `ofl/manrope`, copyright 2018 The Manrope Project
  Authors, designer Mikhail Sharanda), which permits commercial use and
  embedding. It is delivered from Google Fonts; the repo holds no font
  files. See decision 7 and [Legal](#legal).

## Imagery and iconography

- **Style.** Flat, geometric, calm; line icons, no photography, no
  laboratory or diagnostic imagery.
- **Icons.** `lucide-react` line icons (18 px, stroke 1.75 in navigation;
  20 px, stroke 2.2 in page-header pillars), plus a few custom icons drawn
  to the same stroke and size in `customIcons.tsx` (`PillIcon`,
  `PathwaysIcon`, liver, kidney, thyroid).
- **Droplets** appear as line icons for Insulin Resistance, Anemia,
  Hematology and the Lipid Transport section, and nowhere in brand
  artwork (decision 12).
- **Panel identity.** Each Monitoring Panel takes one tint family and a
  round icon disc ([style guide](../ui-ux/style-guide.md#color)).
- **Artwork.** Generated or supplied artwork may illustrate what a thing
  is, never how much of it there is; any geometry that encodes a quantity
  is drawn from cited data ([ADR-0022](../tech/decisions/adr-0022-illustrative-artwork-and-data-drawn-glyphs-coexist.md)).
  Several shipped illustrations were generated in ChatGPT; confirm that the
  generator's terms and the owner's rights allow commercial use (decision 14).
- **Store and marketing images** use sample data only, never real results.

## Voice and tone

**Tone.** Calm, plain, exact. Explains without lecturing; assumes no
medical knowledge; never alarms. Understanding, not diagnosis.

**Principles** (settled in ADR-0023 and `CLAUDE.md`):

- Show only what the lab printed; label a converted or derived number as
  such.
- Cite formulas and reference ranges.
- Keep gaps and uncertainty visible; flag an inconsistency for review
  without claiming the lab is wrong.
- No risk scores, no treatment suggestions; point to a qualified
  specialist for interpretation and next steps.
- One name per concept, as in the
  [Names glossary](../product/concepts/observation.md#names).

**Capitalisation** (decision 15). Title Case for the ten section names
(Get Started, Diagnostic Reports, All Observations, Monitoring Panels,
Hormonal Pathways, Lipid Transport, Scheduled Visits, Medications,
Reference Book, Account) and for panel names. Sentence case for buttons,
labels, descriptions and messages, as in "Export all data", "Sign out",
"Compact view". Shipped exceptions to align: "Generate Test Data",
"Add new Diagnostic Report".

**Phrases.**

| Say | Not |
| --- | --- |
| In range, Borderline, Out of range, Not tested (the shipped status labels) | Normal, abnormal, healthy, unhealthy |
| Printed value; Calculated | Actual value; real value |
| Your results; your history | Your diagnosis; your risk |
| Track, compare, follow over time | Detect, predict, diagnose, treat |
| Ask your specialist about this | You should take, you need to |
| Local by default; saved in this browser | 100% private; no server; nothing leaves |
| Sample data | Test patient; demo patient |

**Error messages.** Say what happened, what is safe, and what to do next;
no blame, no codes in the first sentence. Shipped examples that already
follow it: "That file is not valid JSON." and "Could not back up to the
cloud. Nothing was changed -- try again." Avoid "Something went wrong"
without a next step. Use one dash and one ellipsis style (the app mixes
`--` and `—`, `...` and `…`).

## How the UI applies it

Pointers only; the design system owns the values.

| Topic | Where |
| --- | --- |
| Colour roles, status, panel tints | [style guide, Color](../ui-ux/style-guide.md#color); `web/src/styles/index.css`, `tokens.ts` |
| Type scale, shape, space | [style guide, Typography](../ui-ux/style-guide.md#typography) |
| Components | [style guide, Components](../ui-ux/style-guide.md#components); `web/src/components/primitives/` |
| Shell, navigation, mark placement | [style guide, Navigation](../ui-ux/style-guide.md#navigation); `SideNav.tsx` (768 px and up), `NavBar.tsx` (phones) |
| Page header (overline, two-tone title, pillars) | `PageHeader.tsx`; title second half in `--accent` |
| Motion | [style guide, Motion](../ui-ux/style-guide.md#motion) (still a TODO there) |
| Copy conventions | this file, [Voice and tone](#voice-and-tone) |

## Store asset specs

Sources: the project-meta release hub (read 2026-11-26, with the stores'
own pages) for Play and screenshots; Apple's icon rule is the standard one
and is not in the hub, so re-check it at submission.

| Asset | Spec |
| --- | --- |
| iOS app icon | 1024×1024 PNG, no alpha, square corners (the store rounds them); mark on white |
| Play icon | 512×512, 32-bit PNG, up to 1024 KB |
| Play feature graphic | 1024×500, JPEG or 24-bit PNG, no alpha |
| iPhone screenshots | 6.3 inch: 1179×2556 or 1206×2622 (required); 6.9 inch: 1260×2736, 1290×2796 or 1320×2868; PNG or JPEG, no alpha, 1 to 10 |
| iPad screenshots | 13 inch: 2064×2752 or 2048×2732, if the app supports iPad |
| Play phone screenshots | 2 to 8; 24-bit PNG or JPEG, no alpha; each side 320 to 3840 px; 9:16 or 16:9 |
| Play tablet screenshots | at least 4 if provided; 9:16 or 16:9 |

- Check alpha with `sips -g hasAlpha <file>`. The current favicon and touch
  icon have alpha, so they are not store-ready.
- Files live in this repo, not in `data-storage`; proposed folders (the
  release hub's convention):
  `store/graphics/android/icon-512.png`, `feature-graphic.png`, and
  `store/screenshots/<ios|android>/<set>/<locale>/NN-<screen>.png`.
- Screenshots and listings use sample data only; the app's "Generate Test
  Data" button provides it.
- Confirm with the owner before any store upload or submission.

## Legal

**Disclaimer** (decision 16). Proposed standard text, built from the landing
concept's footer and ADR-0023:

> Paneloom is a record-keeping and calculation tool. It is not a laboratory,
> a diagnostic service or a source of medical advice. Talk to a qualified
> specialist about your results.

Place it in the app footer (now copyright and build line only), on Get
Started, and in every store description. Not yet shown in the app.

**Trademark** (decision 2). No clearance has been done. Until it is, write
"Paneloom" with no symbol; do not use ® (nothing is registered) and use ™
only after the search.

**Fonts.** Manrope: SIL OFL 1.1, commercial use allowed, delivered from
Google Fonts. If a mobile app embeds the font files, ship the OFL text and
copyright line with it.

**Icons.** `lucide-react` is ISC-licensed (npm metadata); keep its notice in
any distribution that bundles it. No third-party notices file exists yet.

**Sign-in buttons.** The Google and Apple sign-in buttons are subject to
those providers' own branding rules; not reviewed here.

**Artwork rights.** The mark was redrawn by hand from a generated raster;
other illustrations were generated or supplied (see Imagery). Rights are
the owner's to confirm (decision 14).

**Repository licence.** `LICENSE` is proprietary, "All rights reserved",
with an unfilled `<YEAR>`. The "open source" claims elsewhere do not match
it (decision 17).

**Not yet written.** Privacy policy and terms (`docs/business/legal.md` is
a placeholder slot; `compliance.md` is a stub). Both stores require a
privacy-policy URL.

## Follow-ups outside this document

Not done here, because they are code or other docs:

- Get Started copy ("zero server transmission", "100% private") and the
  `web/index.html` description ("no server, no account"): decision 6.
- Self-host Manrope: decision 7.
- Fix the `#188490` comment in `index.css`: decision 11.
- Add the disclaimer to the footer and Get Started: decision 16.
- Fill `LICENSE`: decision 17.
- Render the mark at 16 px to confirm the minimum size: decision 10.
- Store-ready icon PNGs: decision 18.
- Docs still describing the removed top bar or other drift:
  [`navigation-and-shell.md`](../tech/navigation-and-shell.md) (top bar and
  "Your data stays in this browser" badge), `docs/ui-ux/journeys.md` (nine
  sections, Hormonal Pathways as a placeholder), `docs/product/README.md`
  and `docs/business/README.md` (cloud sync described as absent or under
  evaluation). Tasks and ADRs mention `TopBar.tsx` as history and stay.
  Already fixed: the top-bar text in the style guide and in journeys.md.

## History

### Decision history

| Date | Decision |
| --- | --- |
| 2026-09-08 | Domain candidates drafted from the [brief](brief.md) |
| 2026-09-09 | `paneloom.com` registered; four lockups generated; palette sampled from the raster, accent darkened for contrast (`220bc00`) |
| 2026-09-10 | Woven knot chosen and redrawn as SVG; page title renamed to Paneloom |
| 2026-09-11 | Desktop restyle after six generated mockups; soft status palette |
| 2026-09-14 | Name locked; `paneloom.com` the production URL |
| 2026-09-18 | Brand has no red as a colour; soft status red marks out-of-range values |
| 2026-12-01 | Brandbook drafted, then completed as proposals (decisions 1 to 18) |

### Brief

The brief that produced both the name and the artwork is kept verbatim in
[`brief.md`](brief.md). For current positioning, see
[Name and meaning](#name-and-meaning).

### Logo candidates

Generated 2026-09-09, all 1254×1254 PNG with transparent backgrounds.
The woven knot was chosen and redrawn as SVG on 2026-09-10; the other
three remain raster-only candidates, kept for the record.

| File | Mark | Note |
| --- | --- | --- |
| [`logo-woven-knot.png`](logo-woven-knot.png) | interlaced square knot | **chosen** — the loom idea read literally; used by the landing concept |
| [`logo-panel-cards.png`](logo-panel-cards.png) | four linked cards | the panel idea read literally; busiest of the four at small sizes |
| [`logo-monogram-p.png`](logo-monogram-p.png) | letter P with a woven counter | most conventional; least tied to the product |
| [`logo-network-ring.png`](logo-network-ring.png) | ring of orbiting nodes | reads as network or community rather than weaving |

[`landing-concept.png`](landing-concept.png) is a full marketing-page
mockup, a concept rather than shipped copy. It states the positioning as
*"Your bloodwork history, woven into one timeline"*, with the three promises
*No accounts. No server. No medical advice.*

### Desktop design reference

[`designs/`](designs/) holds six generated mockups of the Monitoring
Panels grid (ChatGPT, 2026-09-11, PNG, file names as exported). They are
the visual reference for the desktop restyle: tinted panel cards with a
round icon disc, white marker chips, and the soft status colours now in
`web/src/styles/index.css`'s `:root` (see
[`../ui-ux/style-guide.md`](../ui-ux/style-guide.md#color)). They are a
reference, not a spec — the app keeps its own shell and its `PageHeader`
banner rather than redrawing them to match, and the mockups' light/dark
toggle is not built.

### Mobile design reference

[`../assets/mobile-app-shell-design.png`](../assets/mobile-app-shell-design.png)
(also archived in [`designs/`](designs/)) is the ChatGPT visual reference
(2026-09-18) for the mobile phone application shell, showcasing:

1. **Diagnostic Reports list** with date, laboratory name, observation
   count, and status badge.
2. **Monitoring Panels overview** with aggregate summary counter cards (In
   range, Borderline, Out of range, Not tested), quick search/filter
   toolbar, and accordion/card-style panel groups with marker chips.
3. **Slide-out Navigation Drawer** behind the hamburger toggle, displaying
   the brand mark, section list (matching desktop `NAV_ITEMS`), and pinned
   Account footer.

See [`../tasks/task-0040.md`](../tasks/task-0040.md) and
[`../tasks/task-0020.md`](../tasks/task-0020.md) for UX analysis, interaction
notes, and implementation mapping.

### Names considered

Historical record of the process — the name is now locked as
Paneloom, kept below for how the decision was reached.

| Name | Verdict |
| --- | --- |
| `heman.cc` | candidate (2026-08-25) — short for "hematology analyzer" |
| `hematologyanalyzer.cc` | candidate (2026-08-25) — descriptive long form |
| `serum.im` | candidate (2026-08-25) — short, clinical, memorable |
| `in-vitro.cc` | candidate (2026-08-25) — lab-diagnostics term, hyphenated |
| `invitro.im` | candidate (2026-08-25) — same, unhyphenated (note: clashes with Invitro, the large RU/CIS lab chain) |
| `assay.guru` | candidate (2026-08-25) — playful, assay = lab test |
| `bioanalysis.cc` | candidate (2026-08-25) — descriptive, generic |
| `markerly.net` | candidate (2026-09-08) — coined from "marker", product-shaped rather than clinical |
| `markerly.cc` | candidate (2026-09-08) — same on the short TLD |
| `biomarks.net` | candidate (2026-09-08) — biomarkers, shortened |
| `biomarks.cc` | candidate (2026-09-08) — same on the short TLD |
| `bloodtests.cc` | candidate (2026-09-08) — plainly descriptive, matches the repo name |
| `paneloom.app` | candidate (2026-09-08) — panel + loom: the one name so far that says what the app does to the data, weaving readings from different labs and years into one fabric, rather than naming a lab test |
| `paneloom.com` | **registered (2026-09-09)** — same on the default TLD |
| `paneloom.net` | candidate (2026-09-08) — same on `.net` |

Registration was checked by RDAP (`https://rdap.org/domain/<name>`) on
2026-09-08, verified against controls first: a known-registered name must
answer 200 and a nonsense one 404, or the answer means nothing. On that
basis every name above was unregistered except the two on `.im`, which are
unchecked: **`.im` has no RDAP service** — its control answered 404 as
well, so a 404 there means "not covered", not "free". Controls that did
pass, and so make their TLD's answers meaningful: `nic.cc`, `nic.guru`,
`nic.net` and `google.app` all answered 200; a nonsense `.com` answered 404.

Do not check these with the `whois` CLI. It does not follow registry
referrals here: every query, including domains that certainly exist,
returns IANA's record for the *TLD*, which reads as a hit and produces
confident nonsense in both directions. Confirm at a registrar before buying.

Two threads were raised while the list was open. Every name before
`paneloom` is a synonym for "lab test", so none of them says the thing that
distinguishes this from a lab's own portal — that the data stays local and
the point is the trend across years and labs. And the `in-vitro` /
`invitro` pair carries a live trademark risk: Invitro is a large RU/CIS lab
chain, which is the same market the reports this app parses come from, and
hyphenation does not dodge that.

## Approve

Reply with the numbers to approve, change or reject.

1. **Real owner choices:** 2 (trademark search), 4 and 5 (store text),
   6 and 7 (privacy wording, font delivery), 17 (licence), 14 (artwork
   rights).
2. **Taken from the shipped app, approve to confirm:** 1, 3, 8, 11, 12, 13.
3. **New rules of mine, approve or amend:** 9, 10, 15, 16, 18.
