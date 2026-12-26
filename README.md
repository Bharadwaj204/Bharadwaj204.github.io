# Vaniganipalli Bharadwaj · Engineering portfolio

[Portfolio](https://bharadwaj204.github.io/) · [Work](https://bharadwaj204.github.io/work/) · [Lab](https://bharadwaj204.github.io/lab/) · [Recruiter overview](https://bharadwaj204.github.io/overview/)

A static React and TypeScript site for exploring applied AI, data quality, analytics and software engineering. It includes six interactive experiments, detailed studies, a searchable project index and a professional profile.

## Run locally

Use Node.js 22, npm and Python 3 for the preview server. From the repository root run:

~~~sh
npm ci
npm run check
npm run lint
npm run build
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
