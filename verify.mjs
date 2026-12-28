import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import assert from "node:assert/strict";
import { join, extname } from "node:path";
const read = (path) => readFileSync(path, "utf8");
const projects = JSON.parse(read("src/projects.json"));
const pages = [...read("docs/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
assert.equal(new Set(pages).size, pages.length);
const demos = projects.slice(0, 6).map((p) => "/demos/" + p.id + ".mp4");
for (const project of projects) {
  assert(pages.includes("/projects/" + project.id + "/"));
  assert(project.limit && project.status && project.checked);
  for (const ext of [project.demo, project.source])
    if (ext) assert.equal(new URL(ext).protocol, "https:");
}
for (const path of pages) {
  const html = read("docs" + path + "index.html");
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  for (const [, dest] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
    if (pages.includes(dest)) continue;
    assert(
      existsSync("docs" + dest) && statSync("docs" + dest).isFile(),
      path + " → " + dest,
    );
  }
}
const resumes = [
  "Resume",
  "Data-Engineering",
  "Analytics",
  "Software",
  "Machine-Learning",
].map((name) => "Bharadwaj-" + name + ".pdf");
for (const name of resumes) {
  const resume = readFileSync("docs/" + name);
  assert.equal(resume.toString("ascii", 0, 5), "%PDF-");
  assert(
    !/drive\.google|mailto:|tel:|\/EmbeddedFile/i.test(
      resume.toString("latin1"),
    ),
  );
}
for (const [i, slug] of [
  "",
  "data-engineering/",
  "analytics/",
  "software/",
  "machine-learning/",
].entries()) {
  const guide = read("docs/overview/" + slug + "index.html");
  assert(guide.includes("/" + resumes[i]));
  assert(guide.includes("/demos/overview.mp4"));
}
assert.equal(pages.filter((p) => p.startsWith("/overview/")).length, 8);
demos.push("/demos/overview.mp4");
const gallery = read("docs/credentials/index.html");
const assets = readdirSync("docs/credentials").filter((f) =>
  f.endsWith(".webp"),
);
assert.equal(assets.length, 18);
for (const img of [...assets.map((n) => "credentials/" + n), "portrait.webp"]) {
  const file = readFileSync("docs/" + img);
  assert.equal(file.toString("ascii", 8, 12), "WEBP");
  assert(!/EXIF|XMP /i.test(file.toString("latin1")));
  if (img.startsWith("credentials"))
    assert(gallery.includes('href="/' + img + '"'));
}
for (const video of demos) assert(statSync("docs" + video).size > 1000);
for (const name of readdirSync("docs", { recursive: true })) {
  const file = join("docs", name);
  if (!statSync(file).isFile() || name === ".nojekyll") continue;
  assert(
    [
      ".svg",
      ".woff2",
      ".txt",
      ".png",
      ".css",
      ".html",
      ".js",
      ".xml",
      ".webp",
      ".mp4",
      ...(resumes.includes(name) ? [".pdf"] : []),
    ].includes(extname(name)),
    name,
  );
  if ([".js", ".html", ".svg", ".css"].includes(extname(name)))
    assert(
      !/C:\\Users\\|-{5}BEGIN [A-Z ]*PRIVATE KEY|gh[pousr]_[A-Za-z\d]{20,}/i.test(
        read(file),
      ),
      name,
    );
}
console.log(
  "Static checks passed for",
  pages.length,
  "routes and",
  demos.length,
  "videos.",
);
