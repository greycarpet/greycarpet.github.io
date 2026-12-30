# Design QA: Visual Story Panels

**Final result: blocked. Responsive images are in place. The rendered design still needs review.**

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

## Responsive images

Each project cover has three JPEG sizes. The homepage, Work collection, and project pages specify the image width for each layout. The margin grid loads only on screens at least 1,169 CSS pixels wide, where the margins can display it. The original PNGs remain available as source files.

The three 480px covers total 116,599 bytes. At 848px they total 381,882 bytes, and at 1,448px they total 1,323,746 bytes. The grid adds 134,957 bytes on wide screens. Together the largest covers and grid are 84.2% smaller than the original 9,252,378 bytes. This comparison excludes the portrait, fonts and other resources. The browser's actual selections and page speed still need measurement.

All nine cover variants and the grid were inspected as standalone images. The artwork and paper texture remain visible at the smaller sizes. The five pages contain nine responsive cover placements and the three case pages link to full-size JPEGs for social previews.

## Browser review

The cloud computer failed to start. The Product Design comparison with the approved design still requires browser access.

## Required next checks

1. Render the homepage at desktop and narrow widths and compare it with the approved concept.
2. Inspect all three card illustrations, the alternating layout, margin grid intensity, text wrapping, and footer spacing.
3. Inspect the Work index hierarchy and every new article destination.
4. Check keyboard focus, skip links, full-card links, native disclosures, and all affected navigation in the browser.
5. Check for horizontal overflow, clipped content, image distortion, console errors, and loading problems.
6. Record the actual reviewed commit and viewport sizes before considering publication.

No local server, build, screenshot comparison, browser interaction, accessibility audit, performance test, deployment, or live check was performed for this draft. No completed or responsive pass is claimed.
