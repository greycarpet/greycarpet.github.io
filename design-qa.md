# Design QA for Engineering Sketchbook

**Final result: blocked** for visual comparison. The workspace browser was unavailable. The checks below cover the source and standalone artwork.

## Scope

The [design record](docs/design/VISUAL_STORY_PANELS.md) describes the second Engineering Sketchbook concept. It replaces the alternating homepage cards introduced in [PR 13](https://github.com/greycarpet/greycarpet.github.io/pull/13). Keep the original portrait, all three covers and all nine stories.

## Source checks

| Check | Result |
| --- | --- |
| Structure | All 15 HTML pages have one H1, unique IDs, matching explicit tags and valid local heading references. |
| Destinations | All 199 local href and src references resolve in the proposed file tree, including 30 fragments. |
| Homepage | View featured work links to the three cards. Work and Explore all 9 projects open the collection. |
| Work index | The three case study cards match Home in order, content and links. The six supporting stories have distinct destinations. |
| Images | Nine responsive image placements reference 27 existing JPEG candidates. Both CSS background assets are present. |
| Copy | The three outcome summaries preserve the scope of the case studies. No em dash characters or equivalent entities were found in HTML. |
| Scope | Case study pages, six story pages, About, Resume and the PDF are unchanged. |

The portrait guide is a separate 89,815-byte PNG. The full card illustrations were inspected at 480 × 360. A 3:2 cover displays 480 × 320 of that source. The 40% vertical position places the visible area approximately 16 pixels below the top, retaining the top of the cloud and the bottom of the monitor.

## Browser review still needed

1. At 1366 × 768 and 1440 × 900, check that all three illustrations and full project titles are visible before scrolling. Check the 880px height breakpoint and shorter windows. CSS calculations suggest the titles fit at both primary sizes. Actual line breaks depend on font loading and browser settings.
2. At 768px and just below, verify the transition from one row to stacked cards. At 390px and 320px, check navigation, action wrapping, and horizontal overflow. Test larger text.
3. Check the grid in the margins and the arc behind the portrait. Inspect all three cover crops, shared row alignment, the nine-project link and the Work index.
4. Use the keyboard to check focus visibility, the skip link, both hero actions, all full-card links and the footer. Check reduced motion, contrast and network loading.

Record the rendered revision and viewport sizes with any review findings. The [historical review](docs/design/qa/previous-published-release.md) covers an earlier layout.
