# greycarpet portfolio refresh

**Updated:** December 28, 2026  
**Direction:** Warm Editorial, selected as the starting point  
**Status:** Review draft pending publication. Josh accepted the full public About copy, including its four values, and the Reporting Hub narrative with its corrected technical section on December 28, 2026. The revised Cloud Transition narrative and technical section are prepared for review. Secure calling and other project narratives remain drafts; remaining site copy and final presentation are under review. Content approval does not approve publication.

## Purpose and positioning

Help a recruiter or hiring manager understand Josh's work quickly, choose a project to read, and find his resume or contact route. Use **Josh Escobar** as the primary identity and **IT Engineer** as the broad professional headline. Cybersecurity is developing supporting experience rather than an equal headline specialization.

Use professional, simple first-person language that a nontechnical reader can follow. Explain the problem, Josh's contribution, and the result before detailed tools. Keep ownership, AI contribution, estimates, and evidence boundaries accurate. Avoid em dashes in authored public copy.

## Page structure

- **Home:** name, IT Engineer title, brief introduction, professional portrait, three featured projects, a short About introduction, and contact action.
- **About:** fuller background, approach to work, approved values and personal background, and the explanation of the greycarpet technical moniker.
- **Three featured case studies:** Reporting Hub, cloud transition, and secure calling, each with its own page.
- **More work:** six draft supporting summaries, including a link to the existing workstation project.
- **Resume:** public HTML career summary with a PDF generated from the same content.
- **Supporting pages:** secure calling evidence and the custom 404 page.

The primary navigation is Work, About, Resume, and Contact. Work and Contact lead to their homepage sections; About and Resume lead to dedicated pages. The three homepage project links and More work link open their own pages.

The canonical brand spelling is **greycarpet**, lowercase. Its explanation belongs on About. The existing source establishes that it is Josh's personal technical moniker with an associated carpet creature; no origin story is implied beyond confirmed source material.

## Active visual system

`styles.css` imports `assets/portfolio.css`. That file is the source of the implemented presentation tokens.

| CSS token | Value | Use |
| --- | --- | --- |
| `--paper` | `#FAF9F6` | Warm white page background |
| `--ink` | `#272A2D` | Primary text |
| `--muted` | `#60676B` | Secondary text |
| `--accent` | `#A44724` | Burnt orange links and primary actions |
| `--accent-hover` | `#7E3218` | Deeper accent for hover states |
| `--line` | `#D4D1CC` | Section rules |
| `--soft` | `#F1E7DF` | Subtle warm surface |
| `--serif` | Libre Baskerville, with system serif fallbacks | Headings and name |
| `--sans` | Source Sans 3, with system sans-serif fallbacks | Body text and controls |

The body uses `1.3125rem` type and a `1.55` line height, reducing to `1.1875rem` at narrow widths. The general content wrapper is capped at 1120px, and reading pages at 920px. Whitespace, typographic hierarchy, and thin rules provide separation. Navigation wraps on narrow screens.

Use the prepared professional portrait at `assets/josh-escobar-portrait.png` as supporting identity imagery. Keep the person's appearance consistent with the supplied source and avoid claiming that a generated edit preserves every original pixel. Burnt orange is a restrained accent, with light backgrounds and dark readable text throughout.

## Implementation and release

The site remains plain HTML, CSS, and JavaScript with directory-based pages. No routing framework or production build step is required. `npm run dev` starts the local preview server in `tools/preview.mjs`; production hosting remains GitHub Pages.

`resume/index.html`, specifically `#resume-content`, is the canonical public resume source. `tools/build_public_resume.py` generates `assets/Josh_Escobar_Resume.pdf` from it. Review the PDF after content changes.

Preserve the existing feature-branch and pull-request publishing workflow. Review the content, desktop and narrow layouts, keyboard operation, links, and affected downloads before an intentional merge into `main`. A local preview does not mean the live site has changed.

## Decision status

**Selected or confirmed:** Warm Editorial as the starting point; a multi-page site; a fuller About page; the moniker explanation on About; IT Engineer positioning; three featured projects; the professional headshot; burnt orange as the preferred accent; professional plain language; no authored em dashes; the full public About copy, including the exact Curiosity, Service, Reliability, and Integrity statements, and the Reporting Hub narrative with its corrected technical section, accepted December 28, 2026.

**Still under review:** the revised Cloud Transition narrative and technical section, the secure calling narrative and other project drafts, remaining site wording, the complete More work selection, and final page presentation before publication. Content approval does not approve publication.

The older [style guide](STYLE_GUIDE.md) is retained as historical context. This brief supersedes its Nocturnal Lab palette, typography, narrow professional headline, and earlier layout direction. Its requirements for factual scope, professional identity, accessibility, and careful publication remain applicable where they do not conflict with newer owner decisions.
