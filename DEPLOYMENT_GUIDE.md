# Deployment and rollback

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) serves this public user site under GitHub Free. Keep the owner and the user-site repository name aligned. The site uses root-relative routes. No custom domain, paid plan, backend, build secret or external hosting account is required.

## Release

1. Work in a dedicated checkout. Read README.md. Run npm ci, npm run check, npm run lint and npm run build. Keep the generated docs directory under version control. The build replaces that directory, so it must contain only generated files.
2. Preview the site and review desktop, mobile, local interactions, keyboard controls, profile links and external app availability. Check public files for unintended personal information, local paths, draft material and secrets. Scan the exact proposed commit with a secret scanner. Recheck images visually.
3. Review git status and the staged diff. Commit only the approved sources, public assets, metadata and generated output. Push main to Bharadwaj204/Bharadwaj204.github.io. Never upload node_modules, credentials, private evidence or raw audit folders.
4. In Settings → Pages choose Deploy from a branch, main and /docs. Do not recreate the Pages site for each release. The .nojekyll file preserves the static build. The platform publishes subsequent pushes automatically. See [publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
5. Wait for Pages to report success. Open https://bharadwaj204.github.io/ in a signed-out browser. Compare the HTML and asset versions to the expected release. Check deep links, theme, sitemap, mobile navigation and all experiments.

## Rollback

Record the known-good commit before each release. On a clean main branch, use git revert with the faulty release commit, review the resulting changes including docs, run the checks, and push main. For multiple dependent commits, restore the reviewed source and generated site together from a known-good revision in a new commit. Avoid force-pushing. Recheck the public site after the Pages job finishes.

If the initial release must be withdrawn and there is no prior good commit, use the Pages unpublish option. This does not hide a public source repository. Any accidental exposure requires separate containment and credential rotation where applicable. Do not change other repositories or their visibility.

## Version 2.0 quality gate

Run npm run release before staging. It rebuilds docs and checks local destinations, one primary heading per route, project metadata, video files and expected output extensions. Follow with browser and secret checks. Confirm the publishing branch is main with /docs as the source. After the deployment finishes, compare the deployed HTML and static resources with the release build. To roll back this upgrade, revert the version 2 release commit in a clean checkout and verify the previous working site. The known-good pre-upgrade revision is 4946840.
