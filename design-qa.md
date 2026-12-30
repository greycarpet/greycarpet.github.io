# Design QA: Visual Story Panels

**Final result: blocked. Draft source is prepared; rendered design verification and image optimization are pending.**

## Scope and approval

Josh approved the refined Visual Story Panels concept with a restrained grid-paper treatment. This draft applies that direction to the homepage, Work index, and project presentation. [The design record](docs/design/VISUAL_STORY_PANELS.md) captures the current direction and asset provenance.

The previously published layout was subsequently rejected by Josh. Its historical QA is preserved in [the previous release record](docs/design/qa/previous-published-release.md); those desktop results do not validate this new draft.

## Completed source review

| Check | Result |
| --- | --- |
| Page structure | 15 HTML pages inspected for a single H1, duplicate IDs, and balanced explicit tags. No issues found in the source checks. |
| Local references | 199 href/src references resolved against the proposed tree, including 30 fragment references. This is a source check, not an HTTP or browser test. |
| Homepage | Exactly three featured cards. Original hero markup retained. Lower About and Get in touch sections removed. |
| Work index | Three featured cards followed by six smaller story cards with individual destinations. |
| Navigation | Every shared Work link points to /more-work/. Contact uses the supplied LinkedIn URL. |
| Story preservation | All 18 narrative paragraphs for the five newly separated stories retained verbatim. Existing workstation body retained. |
| Featured narrative | Reporting, cloud, and secure-calling narrative paragraphs retained. Overview labels preserve the reviewed metric scopes and contribution boundaries. |
| Copy scan | No em dash characters or em dash HTML entities found in the proposed HTML. |
| Artwork | Individual generated illustrations and the final opaque grid patch were visually inspected as assets. This is not an inspection of their rendered placement. |
| Resume | No PDF or resume article-content changes. Shared navigation and main skip-link target were updated. |
| Independent source review | No factual blockers found. A forced artwork crop at tablet widths was corrected by stacking feature panels at 960px and preserving their full aspect ratio. The actual rendered result remains unverified. |

## Blocking conditions

No computer or browser is attached to this turn. The selected computer is unavailable, and no callable environment attach or browser tools are present. Product Design's rendered comparison cannot be completed through source inspection.

The four new original PNG assets total 9,252,378 bytes. Responsive web-size derivatives and rendered page-loading checks are pending. Lazy loading, decoding hints, and intrinsic dimensions are present, but do not replace optimization or performance measurement.

## Required next checks

1. Prepare appropriately sized image derivatives and verify their appearance.
2. Render the homepage at desktop and narrow widths and compare it with the approved concept.
3. Inspect all three card illustrations, the alternating layout, margin grid intensity, text wrapping, and footer spacing.
4. Inspect the Work index hierarchy and every new article destination.
5. Check keyboard focus, skip links, full-card links, native disclosures, and all affected navigation in the browser.
6. Check for horizontal overflow, clipped content, image distortion, console errors, and loading problems.
7. Record the actual reviewed commit and viewport sizes before considering publication.

No local server, build, screenshot comparison, browser interaction, accessibility audit, performance test, deployment, or live check was performed for this draft. No completed or responsive pass is claimed.
