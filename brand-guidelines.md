---
brand: 50 Ways to Leave Another
owner: Dominique Devereaux
scope: This repository; does not redefine Made-Sick or PIXIE
status: Consolidated owner direction; accepted homepage baseline, subsequent changes review-only
reviewed: 2026-12-25
stylesheet: assets/site.css
---
# 50 Ways brand guidelines

## Authority and use
Read this file and AGENTS.md before changing copy, UI, images or CSS. Reuse current
source and the existing PR before creating anything. Owner instructions supersede
older preservation restrictions: the 29 October correction and 25 December 2026
approval of [PR #108](https://github.com/ibloud/50-ways-to-leave-another/pull/108)
establish the accepted homepage baseline, preserving the graded background,
original artwork and persistent PIXIE entry. Proposed changes still need review
and owner publication approval. The approved source is not proof of full device
or accessibility acceptance. Historical creative strategy stays in
[docs/brand-strategy.md](docs/brand-strategy.md), which must link here.

## Purpose, audience and promise
For independent music, screen and community creators and professionals reviewing
their work. Teach creators to take a project from idea to a reviewable production
package, with budgets, credits, permissions and questions for professional help.
Creative care and economic agency belong together: scope, payment, credit,
permission and exit must remain connected. Do not frame the project as a law firm,
contract service, accredited qualification or professionally validated course.
Preserve the original EP and proposed series as applied development examples.

## Ecosystem responsibilities
50 Ways supplies learning and production context. Made-Sick is the existing
resource directory. PIXIE Project Companion is the current administrative work
and continuity destination, not a new app to build inside this repository.
Current Companion: https://pixie-project-companion-production.up.railway.app/ .
The old pixie/demo is a read-only topic-discovery experiment, not the Companion.
Retain its implementation and history; demote it to an explicitly labelled
prototype link. Do not claim shared sign-in, workspace, publishing or data transfer.
PIXIE's own identity authority is
https://github.com/Loptr-Lab/pixie-ecosystem-guide/blob/review/brand-guidelines-2026-10-29/brand-guidelines.md
(review PR #9; main remains unchanged until approved).

## Visual identity and semantic roles
Keep the graded atmosphere and existing artwork; do not transplant another site's
palette. Literal values belong in shared tokens, not individual pages.

| Role | Existing value | Use |
| --- | --- | --- |
| surface | #100d14 | Canvas |
| surfaceContainer | #18131e | Grouped content |
| surfaceContainerHigh | #211727 | Raised/context surfaces |
| onSurface | #f5ecdc | Main text |
| onSurfaceVariant | #c8bac7 | Supporting text |
| primary | #9c3cf1 | Main action; verify actual text pair |
| link/accent | #f06a4d | Existing links and emphasis |
| identity accent | #d7a84c | Restrained gold signals |

Fraunces is the approved homepage title face; Georgia/Times serif remains the
established secondary display face. Inter/system sans is the reading face. Semantic roles: display for the main title only; headline for major
sections; title for item headings; body for explanations; label for controls and
metadata. Use sentence case, normal tracking and real heading levels. Never shrink
body text to solve layout or use a giant label to imitate hierarchy.

## Layout and spacing
assets/site.css is authoritative: tokens → shared type/components → scoped
functional layouts → minimal breakpoint exceptions. No embedded or per-page
presentation, competing themes, blanket overflow clipping or new CSS framework.
The discovery demo's functional layouts are scoped under body.discovery-demo in the same stylesheet; its search behavior remains separate.
Align section edges; stack headings above explanatory prose when a side-by-side
layout creates an empty column. Keep reading lines bounded (existing target
72–78 characters), but do not push every paragraph into a narrow right-hand rail. General stacked section descriptions should use their available section width; keep explicit `reading-width`, document articles, case notes and invitations bounded. Do not remove a deliberate reading measure to repair a general section.
Use existing shared spacing tokens/rhythm; component and section gaps express
relatedness. No tall fixed-height text panels. Review the full page, not only the
hero. Homepage hierarchy: story/music → practical learning action → applied examples
→ searchable resources → help. The text-led hero uses Fraunces for the title
and a complementary typographic story panel, not duplicate social-card art. Graded background is brand expression, not evidence of Material
compliance. Avoid centered multi-line body copy and forced title line breaks.

## Controls and PIXIE presence
One primary learning action per group; secondary actions have lower emphasis.
Keep Start here → Modules → Practice → Check your work visible across sizes.
Persistent PIXIE entry belongs bottom-right, outside top navigation. Reuse the
actual current Companion sigil, with a visible PIXIE label and accessible name.
Do not replace it with Unicode, a generic star or the supplied page illustrations.
The link opens the existing Companion; it is not a fake inline chat or a claim
that 50 Ways shares private project state. Respect safe areas and reserve space
so the launcher cannot hide footer actions. This is an owner-requested persistent
assistance link, not a claim that navigation is a standard Material primary FAB.

Sigil provenance: copied without modification from Loptr-Lab/pixie-ecosystem-guide
main 0d049b8114c09991ce0382e38661ae72dad64a02, assets/pixie-sigil-proposal.png.
Source and local asset share Git blob 2f2f88570d7e2c9bca15d7fe649c6ed4b41b3a49.

## Images, voice and source integrity
Preserve originals, aspect ratios, alternatives and provenance. Page illustrations
are not app icons. Do not generate replacements, assign new identities or invent
an evolution sequence. PIXIE speaks warmly, directly and practically, with judgment
supported by evidence. 50 Ways instructions explain the action, expected output,
example and next use. Prefer “Record the proposed fee and payment date” over
“Consider compensation.” Avoid hype, jargon, fake partnerships and unsupported
claims of clearance, earnings, savings or training results.

## Learning template contract
Every activity states what the learner does, how to complete it, where the result
goes and what counts as done. Templates need writable/copyable fields and a
fictional worked example. A list of field names alone is not a usable activity.
Use fictional details in public exercises; private contracts and identity details
stay private. Label estimates, proposals, agreed evidence and unresolved items.
A contribution record does not itself transfer rights or execute an agreement.
Keep legal boundaries close to the relevant decision without repetitive blocks.
Verify claims against authoritative sources; record jurisdiction/date/uncertainty.
The fictional capstone score is a paper example, not a learner outcome.

## Accessibility and Material 3 review
Read the relevant Material guidance rather than approximating its appearance.
References: https://m3.material.io/ and the owner-supplied implementation skill
https://github.com/skydashnet/material-design-3-ui-skill . The latter is third-party,
not Google's specification. Review spacing, typography, adaptive design, component
semantics, states, color, accessibility and anti-patterns before delivery. Do not
copy Android-only conventions into the web without justification.
Maintain readable text, contrast, visible focus, keyboard paths, skip navigation,
reduced motion, text scaling and consent/hidden states. Use 48px touch areas where
practical; verify actual 4.5:1 normal-text and 3:1 large-text/UI pairs. These are
verification targets, not an existing certification. Check breakpoint boundaries,
320/390/820/1440 widths and enlarged text; inspect the actual layout visually.

## Source references

Owner-supplied Markdown guidance: https://www.branding5.com/brand-guidelines-md-the-file-every-ai-tool-needs . Used for document structure only; no automatic compliance or paid-tool claims are adopted.

## Release and change record
No main merge, production promotion, domain change or provider deployment without
owner approval after the preview. Record exact commits and distinguish source,
local browser, deployed response and physical-device evidence. Failed access is a
blocker to that check, not permission to claim it passed. A Markdown file does not
make AI compliance automatic; AGENTS/README links and review enforce its use.

29 October 2026: consolidated approved direction from owner corrections, existing
AGENTS, brand-strategy, source and PR #82. This replaces scattered instructions as
the repository's brand entry point; it does not erase historical records.

## Homepage display-font amendment — preview, 29 October 2026

Dominique requested a more playful front-page font, distinct from reading text.
The homepage title previews self-hosted Fraunces, a soft old-style display serif
by Phaedra Charles and Flavia Zimbardi. Only .home-title uses it; body, labels,
controls, other headings and document typography are preserved. Normal tracking,
responsive size and selectable text remain. Source: Google Fonts ofl/fraunces;
assets/fonts/Fraunces-variable.ttf with adjacent Fraunces-OFL.txt (SIL OFL 1.1).
Softness/wonky axes express this proposed display treatment; they are not a change
to the owner-approved body typography. The 25 December owner-approved homepage implementation retains that title treatment;
ongoing physical-device testing remains separate.


## Approved homepage editorial flow — 25 December 2026

The owner accepted the streamlined learning homepage in
[PR #108](https://github.com/ibloud/50-ways-to-leave-another/pull/108), merged as
`cd3e0c42702740dd5bf05694d582c34a2e21a175`. The canonical public site is
https://50ways.loptrlab.com/; the producer pitch remains a separate portfolio
destination at https://ceo.loptrlab.com/ecosystem/projects/50-ways/. The homepage
is the behind-the-scenes learning studio, not the production pitch duplicated.

1. **The story and music.** Lead with the premise, selectable title and one
   prominent Start here action. A secondary route opens the music comparison.
   The complementary story panel shows the working demo, intermediate forms and
   finished recording. Do not repeat the social-preview title graphic in the hero;
   preserve that original asset and social metadata unchanged.
2. **Learn by doing.** Keep Start → Modules → Practice → Review as a visible,
   direct route to actual activities and a reviewable package.
3. **See it in action.** Present the original EP/series development, disclosed
   listening comparison, Making Waves lab and documented case studies before
   the research archive. Keep useful links, clear proposed/actual distinctions,
   and relevant examples. Reuse approved visual and media assets; never force
   unrelated decorative imagery into the layout.
4. **Research and resources.** Use the existing
   [site directory](site-directory.html) to search and retrieve examples,
   worksheets, references and disclosures without requiring sign-in or a new
   service. Keep the complete directory usable without JavaScript, filter locally,
   announce results and provide a clear/reset control. Preserve all original
   deep links and source status. Made-Sick remains the ecosystem resource directory.
5. **Get help.** Make the current PIXIE Project Companion and qualified professional
   review clear, separate destinations. Preserve the original launcher, legal
   limits, privacy/consent and voluntary participation boundaries.

### Editorial accessibility and media

Use the shared 20px-equivalent reading token (`1.111111rem` with this site's
112.5% root) and unitless 1.7 line height for ordinary reading content. Retain
distinct display, heading, control and metadata roles. Use readable contrast,
responsive content-driven grids, visible focus and meaningful semantic controls.
Verify 320/390/820/1440px layouts at normal and doubled text size, keyboard
navigation, clear/reset and no-JavaScript directory navigation. Do not shrink
button labels to fit; adjust available space first. Preserve consent-gated external
players, fallback source links, accessible titles and disclosed recording status.
Do not fetch, re-host or embed additional media without confirmed permissions and
appropriate privacy controls. Native iPad/Safari and VoiceOver acceptance must be
observed independently; browser checks do not certify them.

### Release workflow

Maintain the one authoritative `assets/site.css`, existing static repository and
GitHub Pages canonical host. Preserve source Markdown and generated HTML parity.
Use one batched review PR per related work, check existing CI and obtain owner
approval before production merge; do not create manual Vercel previews or new
hosting. Verify the canonical HTTPS page and requested assets after deployment.
Report exact commits, check results, actual live behavior, and unverified device
acceptance separately. No design update changes legal clearance, contracts,
partner status, governance holds, or deployment authority.
