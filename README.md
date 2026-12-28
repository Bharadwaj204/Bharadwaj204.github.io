# Vaniganipalli Bharadwaj · Engineering portfolio 2.0

[Portfolio](https://bharadwaj204.github.io/) · [Work](https://bharadwaj204.github.io/work/) · [Lab](https://bharadwaj204.github.io/lab/) · [Recruiter overview](https://bharadwaj204.github.io/overview/)

A static React and TypeScript site for exploring applied AI, data quality, analytics and software engineering. It includes six interactive experiments, detailed studies, a searchable project index and a professional profile.

## Run locally

Use Node.js 22, npm and Python 3 for the preview server. From the repository root run:

~~~sh
npm ci
npm run release
npm run preview
~~~

Open http://127.0.0.1:4173/ and use Ctrl or Command + K for search. Preview serves only the generated docs directory. Rebuild after changes. No environment variables, API credentials, database or model downloads are needed.

## Where changes belong

- src/profile.ts holds approved professional copy and links.
- src/projects.json contains only public project descriptions, evidence, limitations and URLs. Related implementations share a stable family identifier.
- src/App.tsx defines pages, navigation, search, skill mapping and the route manifest. src/Labs.tsx contains the six offline examples. src/Terrain.tsx renders the interactive sampled surface.
- src/site.css holds themes and responsive styles. Inter is served locally under its accompanying license.
- public contains reviewed assets. Application captures are identified as screenshots, separate from illustrations.
- build.tsx generates all documents, bundles, metadata, sitemap and robots files. The output folder docs is replaced on each build.

## Add a project

Append a record using the existing schema and a unique lowercase URL-safe id. Include categories, actual technologies, status, summary, section pairs, limitations and review date. Use an empty string for absent or restricted source, demo or art. Confirm public URLs signed out. Only include owned or cleared assets. A new record is automatically public, so keep draft research outside this repository.

The first six entries correspond in order to the lab components and gallery. Update those mappings and the thumbnail association in App.tsx together if reorganizing. Update PROJECT_INVENTORY.md, run the quality checks and follow DEPLOYMENT_GUIDE.md. Never edit only generated output.

## Testing and content

See PORTFOLIO_CONTEXT.md for editorial constraints and TEST_REPORT.md for tested flows. External demos are optional. The site sends no input to them and has no analytics or message collection form. Opening a third-party link leaves the site.

## Version 2.0

- /overview/, /overview/engineer/, /overview/researcher/ and /overview/admissions/ are distinct, linkable reading paths. Use the recruiter print action for a compact, browser-generated summary.
- /ask/ ranks local project evidence and professional copy by keywords. It has no AI API, account requirement or search logging. /research/ contains proposed questions, not publication claims.
- src/Guides.tsx contains audience selections, short briefs, recording links, research interests and local search. src/Experiments.tsx adds diagrams, file review and interactive explanations. The labs use six short, silent MP4 walkthroughs assembled from real browser states.
- The CSV inspector processes up to 500 records in the current tab. Export escapes quotes and prefixes formula-like or fragile fields with an apostrophe. Use sample data. It makes no upload and has no server-side storage.
- src/activity.json is a dated snapshot for selected public projects. To refresh it, verify public visibility and update only the project ID, date and short commit ID. Check the commit links signed out and update the display date. No GitHub credential belongs in this site.
- npm run release checks types, lint, static rendering and the generated pages, links, videos and file types. npm test runs verify.mjs against the last build. Test mobile and desktop controls and scan the exact commit before pushing.

## Version 3.0

The [recruiter guide](https://bharadwaj204.github.io/overview/) has four shareable role views and a general summary. Each view has its own static page and a matching one-page résumé. The introduction video has no audio and includes a text alternative. Project evidence and architecture steps live in src/Hiring.tsx and src/Architecture.tsx. The reproducible retail example runs locally using [Python and SQLite](retail/README.md). Check its snapshot with `python retail/pipeline.py --check` before release.
