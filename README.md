# greycarpet | Josh Escobar

Josh Escobar's portfolio for IT engineering, business systems, automation, and user support. The site uses plain HTML, CSS, and a small JavaScript file and is published through GitHub Pages.

## Current refresh

The working redesign follows **Warm Editorial**, the selected light direction with burnt orange accents and a professional portrait. It is a multi-page site with a focused homepage and a fuller About page. The current direction is documented in [the refresh brief](docs/brand/REFRESH_BRIEF.md).

**Release status:** Josh explicitly authorized publication of the current redesign on December 28, 2026, before continuing to More work. This release includes the homepage, About, Resume/PDF, three featured projects, the existing workstation case, and supporting evidence. More work is deferred; its draft remains saved separately and in repository history. The local browser preview remains blocked by HTTP 503. Deployment and rendered browser QA have not yet been confirmed. The historical brand guide remains available as a record; its Nocturnal Lab visual direction has been superseded.

## Pages

| Page | Purpose |
| --- | --- |
| [Home](index.html) | Introduce Josh as an IT Engineer and feature three projects |
| [About](about/index.html) | Background, approach to work, approved values, and the greycarpet moniker |
| [Reporting Hub](projects/reporting-hub/index.html) | Client reporting automation |
| [Cloud transition](projects/cloud-transition/index.html) | Completing remote access, support, and service migration |
| [Secure calling](projects/secure-voice-trunk/index.html) | Protecting the calling-server connection to the phone provider |
| [Secure calling evidence](projects/secure-voice-trunk/evidence.html) | Supporting records and the limits of what they establish |
| [Workstation project](projects/ansible-linux-deployment/index.html) | Existing case study retained at its published URL |
| [Resume](resume/index.html) | Public career summary and [PDF download](assets/Josh_Escobar_Resume.pdf) |
| [404](404.html) | Recovery links for a missing page |

Contact links lead to Josh's supplied [LinkedIn profile](https://www.linkedin.com/in/joshescobarx/) and [GitHub profile](https://github.com/greycarpet). The public resume excludes personal email and phone.

## Shared presentation

`styles.css` loads `assets/portfolio.css`, the active shared stylesheet. It defines the warm white and charcoal palette, burnt orange accents, Libre Baskerville headings, and Source Sans 3 body text. Pages contain their own semantic content and use shared navigation and footer patterns.

The professional portrait is stored at `assets/josh-escobar-portrait.png`. The greycarpet name remains lowercase. Its explanation lives on About. Earlier styling files and the original mascot asset remain in the repository as existing materials.

## Preview locally

With Node.js available, run this from the repository root:

```sh
npm run dev
```

The command runs `tools/preview.mjs` at `http://127.0.0.1:4173/` by default. It accepts `--host` and `--port` arguments and serves the local custom 404 page for missing files. There is no dependency installation or build step for the static site.

Check the homepage, About, Resume, all case studies, the evidence page, and a missing route. For this authorized release, rendered layout, keyboard, navigation, link, and PDF-download checks will be completed on GitHub Pages because the local browser preview is blocked.

## Updating the public resume

The article with `id="resume-content"` in `resume/index.html` is the canonical public resume content. Generate the PDF from that HTML with Python and ReportLab:

```sh
python tools/build_public_resume.py
```

The generator writes `assets/Josh_Escobar_Resume.pdf`. Review the rendered PDF after changing the HTML. Navigation and website controls are excluded from the PDF; the HTML remains the primary accessible resume view. PDF/UA certification is not claimed.

## Publishing

Keep the established GitHub Pages workflow: prepare changes on a dedicated feature branch and publish through an intentional pull request merge into `main`. Josh has authorized this release. Verify the Pages deployment and rendered site afterward, correct any observed issues, and update `design-qa.md`. Publication authorization does not mean deployment or visual verification has already succeeded.

Use public presentation assets and appropriately scoped project evidence. Do not commit private company records, credentials, raw operational logs, employee data, or font files. A feature branch in this public repository is also public.
