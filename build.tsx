import { build } from "esbuild";
import { renderToString } from "react-dom/server";
import { App, routes } from "./src/App";
import { profile } from "./src/profile";
import projects from "./src/projects.json";
import { cpSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
const origin = "https://bharadwaj204.github.io";
const esc = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
rmSync("docs", { recursive: true, force: true });
cpSync("public", "docs", { recursive: true });
await build({
  entryPoints: ["src/client.tsx", "src/site.css"],
  outdir: "docs",
  bundle: true,
  minify: true,
  target: "es2022",
  define: { "process.env.NODE_ENV": '"production"' },
  external: ["/*.woff2"],
});
for (const { path, title } of routes) {
  const name = esc(
    (path === "/" ? "Applied AI & Data Engineer" : title) +
      " · " +
      profile.name,
  );
  const desc = esc(
    projects.find((p) => path === "/projects/" + p.id + "/")?.summary ||
      title + " · " + profile.description,
  );
  const body = renderToString(<App path={path} />);
  const html =
    '<!doctype html><html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    name +
    '</title><meta name="description" content="' +
    desc +
    '"><link rel="canonical" href="' +
    origin +
    path +
    '"><meta property="og:url" content="' +
    origin +
    path +
    '"><meta property="og:type" content="website"><meta property="og:title" content="' +
    name +
    '"><meta property="og:description" content="' +
    desc +
    '"><meta property="og:image" content="' +
    origin +
    '/share.png"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg"><link rel="preload" href="/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/site.css"><script>try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"light"}catch{}</script></head><body><noscript><style>.plot canvas{background:url(/surface.webp) center/contain no-repeat}.mobile,.tools button,.terrain button,.counter,.filter,.options,.pipe button,.actions button{display:none!important}@media(max-width:875px){.top{height:auto;flex-wrap:wrap}header nav{display:flex;gap:14px;flex-wrap:wrap;order:3;width:100%}}</style></noscript><div data-path="' +
    path +
    '" id="app">' +
    body +
    '</div><script defer src="/client.js"></script></body></html>';
  mkdirSync("docs" + path, { recursive: true });
  writeFileSync(
    path === "/404/" ? "docs/404.html" : "docs" + path + "index.html",
    html,
  );
}
writeFileSync(
  "docs/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes
      .filter((r) => r.path !== "/404/")
      .map((r) => "<url><loc>" + origin + r.path + "</loc></url>")
      .join("") +
    "</urlset>",
);
writeFileSync(
  "docs/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
writeFileSync("docs/.nojekyll", "");
console.log(routes.length + " static entries built");
