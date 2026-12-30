# greycarpet | Josh Escobar

Josh Escobar's portfolio for IT engineering, business systems, automation, and user support. The site uses plain HTML, CSS, and a small JavaScript file, published through GitHub Pages.

## Current design draft

This branch implements the approved **Visual Story Panels** direction: a light editorial layout with burnt orange accents, three illustrated featured cards, subtle graph-paper margins, and separate project stories.

**Status: draft. Rendered design verification and image optimization are blocked by the unavailable computer/browser. This draft has not been published.** See [design QA](design-qa.md) and the [approved direction](docs/design/VISUAL_STORY_PANELS.md).

The homepage keeps the existing header and hero and removes the lower About and Get in touch sections. Header Work opens the complete portfolio index at `/more-work/`. Its three featured projects appear first, followed by six smaller story cards.

## Pages

| Page | Purpose |
| --- | --- |
| [Home](index.html) | IT Engineer introduction and three featured projects |
| [More work](more-work/index.html) | Full portfolio index with three featured cards and six smaller story cards |
| [About](about/index.html) | Background, approach, values, and the greycarpet moniker |
| [Reporting Hub](projects/reporting-hub/index.html) | Reporting automation with practical validation and scope |
| [Cloud transition](projects/cloud-transition/index.html) | Final service migration, remote access, and support |
| [Secure calling](projects/secure-voice-trunk/index.html) | Protecting the connection from the calling server to the provider |
| [Secure calling evidence](projects/secure-voice-trunk/evidence.html) | Supporting records and evidence boundaries |
| [Phone charges](projects/phone-cost-reduction/index.html) | Investigating and resolving avoidable costs |
| [Employee computers](projects/ansible-linux-deployment/index.html) | Lubuntu and repeatable workstation configuration |
| [Client file access](projects/client-file-access/index.html) | Client-specific file and folder access |
| [Server recovery](projects/server-recovery/index.html) | Restoring employee logins and shared files |
| [Calling incident](projects/calling-incident-response/index.html) | Server hardening and the separate provider recovery |
| [IT policies](projects/it-policy-review/index.html) | Preparing documentation for a client review |
| [Resume](resume/index.html) | Public career summary and [PDF](assets/Josh_Escobar_Resume.pdf) |
| [404](404.html) | Recovery links for a missing page |

Contact uses Josh's supplied [LinkedIn profile](https://www.linkedin.com/in/joshescobarx/). The footer also links to [GitHub](https://github.com/greycarpet). The public resume excludes personal email and phone.

## Presentation

`styles.css` imports `assets/portfolio.css`, which retains the existing palette, header, hero, fonts, and general article presentation. `assets/work.css` adds the illustrated cards, Work collection, case-study overviews, and story presentation on the affected pages.

The actual professional portrait remains at `assets/josh-escobar-portrait.png`. Original generated artwork is under `assets/work/`. The original PNGs require optimization before publishing; their exact dimensions, sizes, and Git blob references are in the design record.

Earlier brand guides remain as historical material. The old Nocturnal Lab and text-only project list directions are superseded.

## Preview

With Node.js available, run this from the repository root:

```sh
npm run dev
```

The preview command runs `tools/preview.mjs` at `http://127.0.0.1:4173/` by default and accepts `--host` and `--port`. This is a static site with no dependency installation or build step.

This turn did not run the preview server or open a browser. Check desktop and narrow layouts, navigation, image loading, all article routes, native disclosures, keyboard focus, and the missing-route page. Record actual results and limits in [design QA](design-qa.md).

## Public resume

The article with `id="resume-content"` in `resume/index.html` remains the canonical public resume content. Generate the PDF only after a content change:

```sh
python tools/build_public_resume.py
```

The generator writes `assets/Josh_Escobar_Resume.pdf`. Review the rendered PDF after regeneration. Website controls are excluded, and the HTML is the primary accessible resume view. This design draft does not change the resume article or PDF.

## Publication and history

Use a dedicated branch and an intentional pull request merge into `main`. Verify the Pages deployment against the merged commit and check the affected live pages. A source review does not substitute for the rendered comparison.

The previous release was published through PRs [9](https://github.com/greycarpet/greycarpet.github.io/pull/9), [10](https://github.com/greycarpet/greycarpet.github.io/pull/10), [11](https://github.com/greycarpet/greycarpet.github.io/pull/11), and the documentation follow-up [12](https://github.com/greycarpet/greycarpet.github.io/pull/12). Its historical QA is retained separately; it does not validate this redesign.

Only public presentation assets and scoped project accounts belong in this repository. Do not add private company records, credentials, raw operational logs, employee data, or font files. Branches in this public repository are public.
