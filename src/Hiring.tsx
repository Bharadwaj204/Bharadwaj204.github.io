import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Printer,
  PlayCircle,
  Check,
  Copy,
} from "lucide-react";
import { profile } from "./profile";
import projects from "./projects.json";
import retail from "./retail.json";
export const roles = [
  {
    slug: "",
    name: "Overview",
    title: "Applied AI & data engineering",
    resume: "Resume",
    focus:
      "I build data pipelines and machine learning tools, then test how their outputs affect decisions.",
    skills: "Python, SQL, PySpark, Power BI",
    proof: "Salesforce Certified Agentforce Specialist",
    ids: ["banking", "commerce", "vision", "rowlens"],
  },
  {
    slug: "data-engineering",
    name: "Data engineering",
    title: "Data engineering",
    resume: "Data-Engineering",
    focus:
      "My reporting work at Kantar involved transforming data and validating it before a dashboard refresh.",
    skills: "Microsoft Fabric, PySpark, Python, SQL, ETL",
    proof: "Infosys Springboard · PyMongo case study",
    ids: ["commerce", "rowlens", "banking", "events"],
  },
  {
    slug: "analytics",
    name: "Analytics",
    title: "Data analytics & BI",
    resume: "Analytics",
    focus:
      "I worked on reporting measures and drill-down views at Kantar. In my projects, I use SQL and statistical analysis to check the story behind a total.",
    skills: "Power BI, SQL, pandas, NumPy, Microsoft Fabric",
    proof: "HackerRank · Python (Basic)",
    ids: ["banking", "commerce", "rowlens", "vision"],
  },
  {
    slug: "machine-learning",
    name: "AI & ML",
    title: "Applied machine learning",
    resume: "Machine-Learning",
    focus:
      "I test models against baselines, investigate incorrect predictions and use error costs to guide decisions.",
    skills: "Python, TensorFlow, Keras, OpenCV, NumPy",
    proof: "Coincent · Artificial Intelligence with Python",
    ids: ["vision", "banking", "maps", "commerce"],
  },
  {
    slug: "software",
    name: "Software",
    title: "Software engineering",
    resume: "Software",
    focus:
      "I build browser tools and APIs, with particular attention to input validation, state changes and recovery from errors.",
    skills: "JavaScript, React, TypeScript, FastAPI, PostgreSQL",
    proof: "NxtWave · Rank 33 in DSA CodeVerse Advanced #23",
    ids: ["rowlens", "events", "maps", "commerce"],
  },
].map((r) => ({ ...r, path: "/overview/" + (r.slug ? r.slug + "/" : "") }));
export const highlights: Record<string, string> = {
  banking:
    "48.7% lower simulated error cost on 240 held-out accounts, from ₹11,800 to ₹6,050.",
  commerce:
    "Five linked tables feed five dashboard pages. The retail replay checks 1,200 synthetic orders.",
  vision:
    "Correcting the color channels changed one test prediction from Keep left to No entry at 90.90% confidence.",
  rowlens:
    "Flagged 45 of 180 sample rows for review, with reversible edits in the browser.",
  maps: "Resolved one overlap in a three-line example while holding the highway fixed.",
  events:
    "A test booking reduced free seats from 30 to 29. Cancelling restored all 30 after reload.",
};
export function Tour() {
  return (
    <details className="tour noPrint">
      <summary>
        <PlayCircle size={19} />
        Watch the 60-second introduction
      </summary>
      <video
        controls
        playsInline
        muted
        preload="none"
        src="/demos/overview.mp4"
        aria-label="Silent portfolio introduction and lab walkthrough"
      />
      <p>
        I worked on reporting at Kantar using Fabric, PySpark and Power BI. The
        four demonstrations compare error costs, trace a fictional order into a
        report, correct a color-channel mismatch and preserve a leading zero
        while removing a duplicate. Reach me on LinkedIn through the contact
        page.
      </p>
    </details>
  );
}
export function Hiring({ path }: { path: string }) {
  const role = roles.find((r) => r.path === path)!;
  const [copy, setCopy] = useState("");
  const first = projects.find((p) => p.id === role.ids[0])!;
  return (
    <article className="hiring guide">
      <section className="intro">
        <div className="mono">{profile.name} / Recruiter overview</div>
        <h1>{role.title}</h1>
        <div
          className="rolePick noPrint"
          role="group"
          aria-label="Choose a hiring focus"
        >
          {roles.map((r) => (
            <a
              key={r.path}
              href={r.path}
              aria-current={path === r.path ? "page" : undefined}
            >
              {r.name}
            </a>
          ))}
        </div>
        <p>{role.focus}</p>
        <div className="homeFiles noPrint">
          <a
            className="cvLink"
            href={"/Bharadwaj-" + role.resume + ".pdf"}
            download
          >
            <Download size={17} />
            Download {role.slug ? role.name + " " : ""}résumé <small>PDF</small>
          </a>
          <a href={profile.linkedin}>
            Contact on LinkedIn <ArrowUpRight size={16} />
          </a>
          <button onClick={() => window.print()}>
            <Printer size={16} />
            Print overview
          </button>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
                setCopy("Copied");
              } catch {
                setCopy(location.href);
              }
            }}
          >
            {copy === "Copied" ? <Check size={16} /> : <Copy size={16} />}Copy
            role link
          </button>
          <span role="status">{copy}</span>
        </div>
      </section>
      <div className="roleFacts">
        <a href="/experience/">
          <small>Industry</small>
          <strong>Data Analytics Intern · Kantar</strong>
          <span>Data transformation, validation and reporting</span>
        </a>
        <a href="/experience/">
          <small>Education</small>
          <strong>REVA University · 2026</strong>
          <span>
            B.Tech in AI and Machine Learning · First Class with Distinction
          </span>
        </a>
        <a href="/credentials/">
          <small>Skills &amp; credentials</small>
          <strong>{role.skills}</strong>
          <span>{role.proof}</span>
        </a>
      </div>
      <Tour />
      <div className="guided">
        {role.ids.map((id) => {
          const p = projects.find((item) => item.id === id)!;
          return (
            <a key={id} href={"/projects/" + id + "/"}>
              <div>
                <small className="mono">{p.category[0]}</small>
                <h3>{p.title}</h3>
              </div>
              <p>{highlights[id]}</p>
              <ArrowUpRight size={20} />
            </a>
          );
        })}
      </div>
      <div className="actions">
        <a className="primary" href={"/lab/" + first.id + "/"}>
          Try the{" "}
          {first.id === "vision"
            ? "vision"
            : first.id === "commerce"
              ? "pipeline"
              : first.id === "rowlens"
                ? "CSV"
                : "banking"}{" "}
          lab <ArrowRight size={16} />
        </a>
        <a className="secondary" href="/credentials/">
          Credentials
        </a>
        <a className="secondary" href="/contact/">
          Contact
        </a>
      </div>
      <div className="printOnly">
        {profile.github} · {profile.linkedin}
      </div>
    </article>
  );
}

export function Achievements() {
  return (
    <section className="band wins">
      <div className="row">
        <h2>Selected achievements</h2>
        <a className="link" href="/credentials/">
          All credentials <ArrowRight size={16} />
        </a>
      </div>
      <div>
        {[
          [
            "First Class with Distinction",
            "REVA University · B.Tech",
            "/experience/",
          ],
          ["Rank 33", "DSA CodeVerse Advanced #23", "/credentials/"],
          [
            "Agentforce Specialist",
            "Salesforce certification",
            "/credentials/",
          ],
          [
            "xto10x Hackathon",
            "Masai · Edition 3 participant",
            "/credentials/",
          ],
        ].map(([title, caption, link]) => (
          <a key={title} href={link}>
            <strong>{title}</strong>
            <span>{caption}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Retail() {
  const [region, setRegion] = useState("All regions");
  const [measure, setMeasure] = useState("Revenue");
  const data = retail.rows.filter(
    (r) => region === "All regions" || region === r.region,
  );
  const sums = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((label, i) => ({
    label,
    total: data
      .filter((r) => r.month === i + 1)
      .reduce(
        (s, r) => s + (measure === "Revenue" ? r.paise / 100 : r.orders),
        0,
      ),
  }));
  const value = (n: number) =>
    (measure === "Revenue" ? "₹" : "") + n.toLocaleString("en-IN");
  return (
    <section className="retail" id="retail">
      <div className="mono">Companion project · Python &amp; SQLite</div>
      <h2>Can a retry inflate revenue?</h2>
      <p>
        I generated 3,003 synthetic sales lines. The first load accepted{" "}
        {retail.audit.loaded.toLocaleString("en-IN")}, skipped one retry and
        rejected two invalid rows. Replaying the entire file added{" "}
        {retail.replay.loaded} rows. SQL groups lines into orders before summing
        sales.
      </p>
      <div className="reportControls">
        <label>
          Region
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            {["All regions", "East", "West", "North"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label>
          Measure
          <select value={measure} onChange={(e) => setMeasure(e.target.value)}>
            <option>Revenue</option>
            <option>Orders</option>
          </select>
        </label>
      </div>
      <h3 aria-live="polite">
        {region} · {value(sums.reduce((s, r) => s + r.total, 0))}{" "}
        {measure === "Orders" ? "orders" : "in sales"}
      </h3>
      <div className="retailBars">
        {sums.map((r) => (
          <div key={r.label}>
            {r.label}
            <i
              style={{
                width:
                  (100 * r.total) / Math.max(...sums.map((t) => t.total)) + "%",
              }}
            />
            <b>{value(r.total)}</b>
          </div>
        ))}
      </div>
      <p>
        Six fictional months. The chart uses a saved SQL result. Each bar is
        scaled to the largest month in this selection.
      </p>
      <a
        className="link"
        href="https://github.com/Bharadwaj204/Bharadwaj204.github.io/tree/main/retail"
      >
        Run the pipeline and checks <ArrowUpRight size={15} />
      </a>
    </section>
  );
}
