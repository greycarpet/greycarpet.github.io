# greycarpet | Josh Escobar

Josh Escobar's portfolio for IT engineering, business systems, automation, and user support. The site uses plain HTML, CSS, and a small JavaScript file, published through GitHub Pages.

## Engineering Sketchbook

The homepage introduces Josh as an IT Engineer and presents three illustrated projects in one desktop row. The cards stack on small screens. The Work link and the button below the cards lead to `/more-work/`, where six more stories follow the same featured projects.

See the [design record](docs/design/VISUAL_STORY_PANELS.md) for layout and content decisions and [design QA](design-qa.md) for source checks and pending visual review.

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

The original professional portrait remains at `assets/josh-escobar-portrait.png`. Original generated artwork is under `assets/work/`. The pages use responsive JPEGs for project covers and a separate JPEG for the grid. A separate decorative PNG adds drafting marks behind the homepage portrait.

Earlier brand guides remain as historical material. The old Nocturnal Lab and text-only project list directions are superseded.

## Preview

With Node.js available, run this from the repository root:

```sh
npm run dev
```

The preview command runs `tools/preview.mjs` at `http://127.0.0.1:4173/` by default and accepts `--host` and `--port`. This is a static site with no dependency installation or build step.

Check desktop and narrow layouts, navigation, image loading, all article routes, native disclosures, keyboard focus, and the missing-route page. Record actual results and limits in [design QA](design-qa.md).

## Public resume

The article with `id="resume-content"` in `resume/index.html` remains the canonical public resume content. Generate the PDF only after a content change:

```sh
python tools/build_public_resume.py
```

The generator writes `assets/Josh_Escobar_Resume.pdf`. Review the rendered PDF after regeneration. Website controls are excluded, and the HTML is the primary accessible resume view. The Engineering Sketchbook update leaves the resume article and PDF unchanged.

## Publication and history

Use a dedicated branch and an intentional pull request merge into `main`. Verify the Pages deployment against the merged commit and check the affected live pages. A source review does not substitute for the rendered comparison.

[PR 13](https://github.com/greycarpet/greycarpet.github.io/pull/13) introduced the illustrated case studies and full Work index. See [the earlier QA record](docs/design/qa/previous-published-release.md) for the layout that preceded it.

Only public presentation assets and scoped project accounts belong in this repository. Do not add private company records, credentials, raw operational logs, employee data, or font files. Branches in this public repository are public.
