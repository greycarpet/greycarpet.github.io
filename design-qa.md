# Design QA: Warm Editorial multi-page draft

**final result: blocked**

## Source visual target

- User-selected direction: Warm Editorial, option 1 from the latest burnt orange and headshot set.
- Selected source: `docs/design/warm-editorial-selected.png`.
- Revised homepage mock reflecting the dedicated About destination: `docs/design/homepage-reference.png`.
- Latest user direction adds personal background and keeps the greycarpet explanation on the About page.

## Implementation state

The HTML/CSS/JavaScript implementation is prepared locally. It remains a review draft. No production deployment or merge into main is part of this checkpoint.

The standard preview command was attempted from the project root. The development server subsequently returned HTTP 200 when checked within its launch session. The cloud browser could not reach the preview and returned HTTP 503 with the visible message: "upstream connect error or disconnect/reset before headers. reset reason: connection termination". Restarting the server and preview connection together did not resolve the bridge failure.

## Browser evidence and comparison

- Intended primary viewport: desktop web, with additional narrow-screen checks.
- Browser route attempted: the required Work-mode local preview on port 4173.
- State reached: connection failure, not a rendered website.
- Implementation screenshot: unavailable because the website did not render.
- Source/implementation density normalization: not performed.
- Full-view and focused comparison: blocked.
- Primary click journeys, keyboard behavior and responsive rendering: not browser-verified.
- Browser console: application errors cannot be assessed without a rendered page.

No visual match, responsive pass, accessibility compliance or deployment success is claimed.

## Findings

- [P1] Preview connection prevents visual acceptance.
  Evidence: cloud browser repeatedly returned the same upstream HTTP 503 while the development server responded inside its launch session.
  Impact: the required visual comparison and interaction checks cannot be completed.
  Next step: restore the Work-mode preview connection, open the rendered site, then compare it with the selected source before accepting the implementation.

## Required fidelity surfaces

| Surface | Current status |
| --- | --- |
| Fonts and typography | Libre Baskerville and Source Sans 3 configured; rendered loading, weights and wrapping unverified. |
| Spacing and layout rhythm | Responsive CSS prepared; rendered proportions and overflow unverified. |
| Colors and tokens | Warm white, charcoal and burnt orange configured; calculated accent-on-paper contrast 5.69:1, white-on-accent 5.99:1, body text 13.71:1 and muted text 5.46:1. These calculations do not replace visual or accessibility testing. |
| Images | Supplied portrait used through generated cutout and circular treatment; actual rendered crop and edge quality still need inspection. |
| Copy and content | Current project drafts applied, About expanded from owner statements, no em dashes in authored HTML. Josh accepted the full public About copy, including its four values, and the Reporting Hub narrative with its corrected technical section on December 28, 2026. The revised Cloud Transition narrative and technical section are prepared for review. Secure calling and other project narratives remain drafts. Final presentation and publication remain pending. |

## Functional checks completed outside Browser

- Inspected page structure, H1 counts, unique IDs and internal destinations.
- Resolved the résumé link to the About moniker anchor.
- Kept existing case-study and evidence URLs reachable.
- Checked the résumé PDF against its canonical HTML content and visually inspected its two rendered pages.
- Kept contact limited to the approved public destinations.
- For the subsequent values-only update, checked exact approved text, heading order, unique IDs, affected internal links, and em-dash absence. No preview retry was performed.

## Comparison history

No actual design comparison has occurred. Preview troubleshooting is not counted as a design-QA iteration.

## Acceptance checklist

1. Restore browser access to the local preview.
2. Capture the homepage and compare against the selected reference in the same comparison input.
3. Check About, all three featured case studies, More work, the supporting workstation story, résumé and evidence routes.
4. Verify narrow-screen layout, keyboard focus, primary links, PDF download and browser console.
5. Fix actionable P0/P1/P2 issues, recapture and compare again.
6. Change this result to passed only after the visual and interaction checks succeed.
