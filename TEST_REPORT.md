# Release verification · 26 December 2026

This report covers the static portfolio. External apps have separate test histories. A successful request to a launcher or a sleeping free service does not verify the app's full feature set.

## Local checks

- TypeScript no-emit checks, ESLint, the production static build and npm audit passed. The build produces 41 indexed pages plus a custom error document.
- Chrome visited all 41 routes at 1440, 820, 390 and 320 CSS pixels. Checks covered the main heading, horizontal overflow, internal destinations, initial images and browser errors. No route or overflow failures were observed in the passing run.
- Automated axe checks covered 14 representative pages using WCAG 2.0 and 2.1 A/AA rules. No violations were detected. This is not an accessibility certification. Manual screen reader testing and native Safari testing are still useful.
- The browser exercised the keyboard skip link and command search, mobile menu, theme persistence, reduced-motion startup, terrain controls, skill selection, catalogue search, combined filters and reset.
- The risk example reproduced costs at 0.50, 0.30 and 0.15. Additional checks covered corrected channel output, map feature inspection, two CSV corrections and undo, all five pipeline steps, reservation, simulated reload and cancellation.
- Signed-out checks returned successful responses for 18 public project repositories, 21 demo or launcher entries and the GitHub profile. LinkedIn restricted automated access. Its profile link is supplied by the owner’s résumé.
- All four application screenshots came from signed-out views. The homepage and work covers are concept illustrations. No real messages, private records or customer data are needed.

## Reproduction

Run the checks in README.md. Use an empty browser profile and test both color themes. Visit the sitemap paths, check the command shortcut, use Tab and Enter, then repeat at mobile width. Toggle reduced motion. Verify the six labs against the written outcomes and try the zero-results state in the explorer. Run Lighthouse in mobile and desktop modes. Record the version and environment, as simulated measurements vary.

For release review, inspect every staged path, run a redacted secret scan on the commit, and compare the deployed static HTML with the local build. A clean automated scan cannot rule out every disclosure. Keep private evidence and credentials outside this repository.

## Version 2.0 checks · 27 December 2026

The expanded build has 46 indexed pages, including three additional audience guides, research notes and local search. A separate 404 document handles unknown paths. Chrome tested all 46 pages at 1440, 820, 390 and 320 CSS pixels. The 184 combinations passed the route and overflow checks. Automated WCAG 2.0 and 2.1 A/AA checks covered 19 representative routes. No violations were detected in that sample.

The focused test exercised audience navigation, question prompts and empty results, a synthetic reporting transformation, cost changes and reset, the network layer selector, the keyboard map divider, CSV import and export, the ETL example, booking state, video playback, mobile lab selection, contact-link copying and static rendering. CSV fixtures included commas in quotes, duplicates, blank values, formula-like text, malformed rows and an oversized file. Downloaded data was checked locally and the import flow made no external requests.

The six silent walkthroughs are step-by-step captures of the portfolio examples. Four more public application screenshots cover pricing, DriveSense, NETCONF and voltage stability. The first release notes above are historical. The five GitHub snapshot links point to approved public projects.

## Public profile update

All 47 indexed routes passed local layout and internal link checks at 1440, 820, 390 and 320 CSS pixels. Selected templates including the gallery passed automated accessibility checks. Browser tests covered filtering, all 18 preview images, keyboard controls, the downloaded PDF, site search, the six labs, the recordings and access to certificate excerpts without JavaScript. The public PDF has one page and eight links. The credential excerpts document the supplied records. Issuer status was not independently verified.

## Version 3.0

The build checks 51 indexed pages, seven videos and the mapping from five recruiter views to their PDF files. Local Chrome checks covered the 51 pages at 1440, 820, 390 and 320 pixels, the 18 credential excerpts, the five matching downloads, link copying, lab interactions, six architecture diagrams, walkthrough playback and the retail filters. The replay test compared integer totals and row counts across two loads of one fictional CSV. These tests cover portfolio fixtures, not external service uptime or production-scale performance.
