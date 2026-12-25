# Shared ecosystem instructions — 50 Ways to Leave Another

Before editing, explicitly read the [current shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md) as well as this file and the locally applicable brand, contribution, privacy, rights, and release guidance. A link alone does not establish that those instructions were read. Review the current repository, existing assignments and relevant PRs before creating parallel work. Reuse available native tools and approved assets before introducing new services or spending. Preserve original art, authorship, rights records, approved reading measures and existing governance holds.

Shared guidance does not override repository-specific canon, privacy, security, licensing, legal review or release authority. Governance remains locked; no release or paid work is authorized by this entry. Keep private materials and participant data out of the repository. Distinguish factual evidence from proposals and code-level checks from physical iPad/VoiceOver acceptance. Implement accessible controls and preserve explicit consent and exit paths; native acceptance is tester work and remains unverified until observed.

Read [README.md](README.md), [START-HERE.md](START-HERE.md), [brand-guidelines.md](brand-guidelines.md), [CONTRIBUTOR-POLICY.md](CONTRIBUTOR-POLICY.md), [RIGHTS-AND-CLEARANCE.md](RIGHTS-AND-CLEARANCE.md), [privacy.md](privacy.md), [RELEASE-CHECKLIST.md](RELEASE-CHECKLIST.md) and [LICENSE.md](LICENSE.md), as relevant.

# Required brand authority

Read [brand-guidelines.md](brand-guidelines.md) before any design, copy, image or
CSS change. The owner's 29 October correction (PR #82) and 25 December
2026 audience-first homepage approval ([PR #108](https://github.com/ibloud/50-ways-to-leave-another/pull/108))
supersede the earlier layout freeze for these accepted changes. Preserve original
art and graded background; review proposed changes before publication. Read the
shared Material 3 references and local brand guidance before making UI changes;
document blocked checks. Do not substitute icons, themes, hosts or invent approvals.

# Site presentation and completion requirements

Preserve the approved 50 Ways identity and audience-first homepage flow. The
homepage serves independent creators learning production; the portfolio pitch is a
separate destination. Keep a readable text hero and a meaningful secondary visual
(the working demo to finished recording), not a duplicate social-card headline.
The approved order is story/music → learn by doing → applied examples/listening
→ research/resources → help. Keep the four learning steps directly reachable;
use the existing searchable site directory and preserve content, deep links,
resource citations, legal disclosures and the persistent PIXIE entry.

Use the existing `assets/site.css`, scoped functional layouts and matching
document styles. Do not replace the palette, Fraunces homepage title, artwork,
media-consent behavior or introduce a framework or separate site. Follow the
shared 20px-equivalent editorial reading scale and unitless 1.7 leading; test
narrow phone, tablet, desktop and 200% text sizing, visible focus, contrast and
keyboard interaction. Relevant media must be permissioned, consent-gated where
external, and accompanied by accessible names and direct source links. Test
resource search, empty results, reset and no-JavaScript navigation.

Public reading paths must lead to readable HTML, including links between
curriculum, research, guides and templates. Keep Markdown as editable source and
an explicitly labelled source/download option. Markdown is not a legal-review
status indicator. Formatting a document does not imply attorney review or
clearance; preserve its actual qualifications and source-review dates.

Run `python3 scripts/build_documents.py` after Markdown edits. Install the pinned
dependency in requirements-docs.txt. Run `python3 scripts/build_documents.py --check`
to check reproducibility, local HTML links, fragments and image/style targets.
Commit generated HTML with source changes so the existing static host can serve
it without a new hosting system or client-side Markdown renderer. GitHub Pages
at https://50ways.loptrlab.com/ is the canonical public destination; use the
existing repository review and CI process, one batched PR for related changes,
and owner approval before merge. Do not create manual preview deployments,
change DNS/hosting or present an unrelated preview as canonical. After an
approved merge verify the actual public response, assets and relevant behavior.

Report source changes, passing checks, deployment status and observed live
behavior separately. A merged PR or an existing link target is not evidence that
the whole site is review-ready. Do not describe legal review as complete unless
the project's actual retained counsel review supports that claim.
