# Brand

> **Draft brandbook** (assembled 2026-12-01), pending owner review. It
> gathers what the docs and the app already settle; anything unsettled or
> contradictory is listed under [Open decisions](#open-decisions).

This file owns identity and spirit.
[`../ui-ux/style-guide.md`](../ui-ux/style-guide.md) is the design system
that operationalizes it: UI colour tokens, type scale, shape, components
and interaction patterns.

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

## Name

**Paneloom** — locked. Panel + loom: the monitoring panels the product is
organized around, and the weaving of readings from different laboratories,
units and years into one comparable series. See
[Names considered](#names-considered) for how it was reached.

- Write it as one word with a capital P: **Paneloom**.
- Production URL: `paneloom.com`, registered 2026-09-09.
  `blood.isayenko.net` is retired and no longer served;
  `www.paneloom.com` does not resolve. `paneloom.app` / `.net` were
  unregistered on 2026-09-08; only `.com` is in
  [`budget.md`](../business/budget.md).
- `project-bloodtests-v3` is the repository name, not the product name.

## Positioning

A browser-based blood-test tracker that helps people make sense of their
bloodwork as a connected picture over time. It is not a laboratory, a
diagnostic service or medical advice. Purpose, audience and clinical
boundary:
[ADR-0023](../tech/decisions/adr-0023-product-purpose-and-clinical-boundary.md)
and [`../product/README.md`](../product/README.md).

## Visual direction

Flat, geometric, calm. Clinical without being cold, and deliberately not
looking like a laboratory: no red in the brand palette (the app's soft
status red, `--status-bad`, marks out-of-range values only), no droplets,
nothing that reads as a laboratory or a diagnosis. Where the app departs
from this, see [Open decisions](#open-decisions).

## Mark and logo

### Mark

The **woven knot**, chosen 2026-09-10: two navy bands woven through two
teal bands. [`paneloom-mark.svg`](paneloom-mark.svg) was hand-drawn from
`logo-woven-knot.png` as four rotated copies of one arm and stub, on a
100×100 view box, with a transparent background and no embedded raster.

`web/public/brand/paneloom-mark.svg` and `web/public/favicon.svg` are
identical copies of it.

### Lockup

Horizontal: mark to the left of the wordmark, "Paneloom" in navy.

| In the app | Value |
| --- | --- |
| Mark size | 26×26 px |
| Gap to wordmark | 8 px |
| Wordmark | live text, Manrope 700, 19 px, letter-spacing −0.2 px, navy |
| Behaviour | links to Monitoring Panels |

The sidebar collapses to the mark alone.

The raster lockup in
[`logo-woven-knot.png`](logo-woven-knot.png) is the generated original
that the mark was redrawn from.

### Applications

Mark sources and font licenses live in this folder; each application lives
with the code that consumes it (favicon, web splash, social cards, app
icons, store screenshots).

| Where it appears | Location |
| --- | --- |
| Web favicon (vector) | `web/public/favicon.svg` |
| Web favicon (PNG fallback, 32×32) | `web/public/favicon.png` |
| iOS home-screen icon (180×180) | `web/public/apple-touch-icon.png` |
| In-app header mark | `web/public/brand/paneloom-mark.svg`, rendered by `SideNav.tsx` (768 px and up) and `NavBar.tsx` (phones) |
| Browser theme colour | `#062a4f`, in `web/index.html` |

### Usage rules

- Start from `paneloom-mark.svg`; after changing it, update both copies and
  the two PNG icons.
- Keep the mark flat: its own five colours, no gradients inside it.
- The favicon and touch icon are cached for a year (`web/public/_headers`):
  new artwork needs a new filename, referenced from `web/index.html`.
- Next to the visible name, the mark is decorative (empty `alt`); the link
  around both carries the accessible label.

## Colour

The brand palette is fixed by the SVG redraw of the mark.

| Colour | Hex | In the mark | UI token |
| --- | --- | --- | --- |
| Deep navy (dominant, ink) | `#062A4F` | two arms, one stub | `--navy`, `--text` |
| Teal | `#3EB0B0` | one arm | `--brand-teal` |
| Deep teal | `#2A9EA4` | one arm | `--brand-teal-deep` |
| Mid blue-teal | `#1F8D9A` | two stubs | none |
| Dark blue-teal | `#0D768F` | one stub | none |

- Text and controls use the style guide's text-safe roles (`--accent`,
  `--primary`, `--link`), which are darker than the brand teals.
- Status colours are semantic and independent of the brand palette.
- All UI values and panel tints:
  [style guide, Color](../ui-ux/style-guide.md#color), implemented in
  `web/src/styles/index.css`.
- The [landing concept](landing-concept.png) adds near-white grounds and
  soft mint gradients; it fixes no exact values for them.

## Typography

- **App**: Manrope, weights 400 / 500 / 600 / 700, loaded from Google
  Fonts; fallback `-apple-system, BlinkMacSystemFont, 'Segoe UI',
  sans-serif`. Scale:
  [style guide, Typography](../ui-ux/style-guide.md#typography).
- **Codes and formulas**: monospace.
- **Generated lockups**: geometric sans, rounded terminals, lowercase-heavy
  wordmark. The typeface is unidentified, because the lockups are raster
  artwork, not set type. The app sets the wordmark as live text in its own
  font stack rather than tracing the raster letters.

## Voice and tone

Settled principles:

- **Understanding, not diagnosis.** No risk scores or treatment
  suggestions; interpretation and next steps belong with a qualified
  specialist.
- **Only what the lab printed.** A converted or derived number is never
  presented as printed.
- **Cited.** Every formula and reference range carries a primary source.
- **Approachable.** Assume no medical knowledge; explain what a marker
  represents and how it relates to others.
- **Honest about limits.** Keep gaps and uncertainty visible; flag a
  possible inconsistency for review without claiming the lab is wrong.
- **Precise about data.** Results stay in the browser by default. They can
  leave through a deliberate share link or an opt-in cloud copy; the opt-in
  NLM lookup sends test names, never values.
- **One name per concept**, as defined in the
  [Names glossary](../product/concepts/observation.md#names).

Existing copy, for reference (no tagline is chosen):

| Line | Where |
| --- | --- |
| *Your results. Your history. In your browser.* | app sidebar |
| *Track today. See tomorrow.* | landing concept, under the logo |
| *Your bloodwork history, woven into one timeline.* | landing concept, headline |
| *Your data. A clearer picture.* | landing concept, overline |
| *No accounts. No server. No medical advice.* | landing concept; predates opt-in sign-in |

## Do and don't

| Do | Don't |
| --- | --- |
| Use the SVG mark as drawn | Recolour it, add gradients or trace the raster lockups |
| Set the name as live text beside the mark | Rename it or split it into two words |
| Keep navy dominant, with teal accents | Set text in the lighter brand teals |
| Reserve status colours for status | Use red as a brand colour |
| Keep imagery flat, geometric and calm | Add droplets or laboratory and diagnostic imagery |
| Say what stays local and what can leave | Imply that nothing can ever leave the device |
| Support a conversation with a specialist | Imply a lab, a diagnosis or medical advice |

## Open decisions

1. **Tagline**: none chosen among the lines above.
2. **Privacy wording**: "No accounts. No server." (concept), "no server, no
   account" (`web/index.html` description) and "100% private" / "zero server
   transmission" (Get Started, signed out) sit beside an app-owned Worker,
   opt-in sign-in, share links and the NLM lookup.
3. **Wordmark colour**: "loom" is sometimes teal in brand artwork; the app
   sets the whole name in navy.
4. **Wordmark typeface**: whether Manrope is the official wordmark face, or
   the unidentified raster lettering is to be matched.
5. **Red**: beyond out-of-range values, the app also uses red for error text
   and destructive actions, rose and crimson panel tints, and a maroon
   Lipid Transport outline.
6. **Droplets**: ruled out above, yet used as an icon for Insulin
   Resistance, Anemia, Hematology and Lipid Transport, and shown in the
   landing concept.
7. **Teal origin**: a comment in `index.css` derives `--accent` from a brand
   teal `#188490` that is not in this palette.
8. **Logo rules**: clear space, minimum size, dark-background and one-colour
   variants.
9. **Missing applications**: Android and store icons, social card.
10. **Voice**: tone register, title versus sentence case (buttons mix both)
    and error-message style are TODOs in the
    [style guide](../ui-ux/style-guide.md#voice--copy).
11. **Disclaimer**: ADR-0023 expects "consult a specialist" wording wherever
    computed figures appear; none was found in `web/src`. No standard
    disclaimer is chosen (the landing concept footer drafts one).

Related doc drift: the style guide and
[`navigation-and-shell.md`](../tech/navigation-and-shell.md) still describe a
desktop top bar with a "Your data stays in this browser" badge; the app has
neither.

## History

### Brief

The brief that produced both the name and the artwork is kept verbatim in
[`brief.md`](brief.md). For current positioning, see
[Positioning](#positioning).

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
