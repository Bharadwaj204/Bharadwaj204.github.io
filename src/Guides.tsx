import { Resume, resumePath } from "./Credentials";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Copy,
  Check,
  GitCommitHorizontal,
  BookOpen,
  MessagesSquare,
} from "lucide-react";
import projects from "./projects.json";
import activity from "./activity.json";
import { profile, education, experience } from "./profile";
export const views = [
  {
    title: "Recruiter",
    path: "/overview/",
    lead: "Applied AI and data engineering",
    text: "A short introduction to my experience, technical strengths and four projects that demonstrate how I work.",
    ids: ["banking", "vision", "maps", "rowlens"],
    next: "Experience and training",
    target: "/experience/",
  },
  {
    title: "Engineer",
    path: "/overview/engineer/",
    lead: "Follow a request through the system",
    text: "Trace an input from a browser to a service, inspect the storage boundary and consider the failure modes. Each study has a working example or a recorded test.",
    ids: ["events", "commerce", "maps", "rowlens"],
    next: "Try the engineering lab",
    target: "/lab/",
  },
  {
    title: "Researcher",
    path: "/overview/researcher/",
    lead: "Inspect the evidence",
    text: "Start with the dataset and evaluation method. Follow the trade-offs, inspect the limits of each example and consider a follow-up experiment.",
    ids: ["banking", "vision", "income", "5g"],
    next: "Methods and research questions",
    target: "/research/",
  },
  {
    title: "Admissions",
    path: "/overview/admissions/",
    lead: "Academic interests and project work",
    text: "My interests connect statistical learning, computer vision and networked systems. These studies show the path from a classroom concept to a working experiment.",
    ids: ["vision", "banking", "maps", "netconf"],
    next: "Education and participation",
    target: "/experience/",
  },
];
export function Views({ path = "" }: { path?: string }) {
  return (
    <div className="views">
      <span className="mono">Explore as</span>
      <div>
        {views.map((v) => (
          <a
            key={v.path}
            href={v.path}
            aria-current={path === v.path ? "page" : undefined}
          >
            {v.title} <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </div>
  );
}
export const briefs = [
  [
    "Which accounts merit review?",
    "Compare the cost of false alarms and missed defaults on 240 held-out synthetic accounts.",
    "Simulated cost fell 48.7%, from ₹11,800 to ₹6,050 on 240 held-out accounts.",
    "Test how the choice changes with a different default rate and per-error costs.",
  ],
  [
    "Why did one sign look wrong to the model?",
    "Trace a synthetic sign through the upload and training pipelines, then align RGB and BGR channels.",
    "The corrected pipeline predicted No entry with 90.90% confidence on one synthetic sign.",
    "Run the same regression across a licensed, class-balanced test set.",
  ],
  [
    "How can a map stay legible at smaller scales?",
    "Keep the highest-priority highway fixed and move lower-priority features until the symbol footprints clear.",
    "One overlap became zero in the recorded three-feature example.",
    "Measure displacement and topology changes on densely connected roads.",
  ],
  [
    "Can a spreadsheet quietly break an identifier?",
    "Review duplicates and fragile identifiers locally, keep the original value and allow edits to be reversed.",
    "The sample flagged 45 of 180 rows for inspection.",
    "Evaluate false positives and memory use on larger files.",
  ],
  [
    "Where does a revenue chart get its totals?",
    "Trace fictional orders through relational tables, validation checks, SQL and a dashboard.",
    "The sample workflow populated five dashboard pages without a remote database.",
    "Add repeatable checks for duplicate loads and orphaned records.",
  ],
  [
    "Does the seat count survive a reload?",
    "Reserve a seat through Express, reload, cancel and read the state again.",
    "The deployed test moved from 30 to 29 and back to 30 seats.",
    "Test competing reservations and expiry at the same capacity limit.",
  ],
];
export function Brief({ index }: { index: number }) {
  const [question, method, result] = briefs[index];
  return (
    <section className="brief">
      <div className="mono">30-second brief</div>
      <h2>{question}</h2>
      <p>{method}</p>
      <p>
        <strong>Observed</strong> {result}
      </p>
      <a className="link" href={"/lab/" + projects[index].id + "/"}>
        Try the experiment <ArrowRight size={16} />
      </a>
    </section>
  );
}
export function Walkthrough({ index }: { index: number }) {
  return (
    <details className="recording">
      <summary>Watch the lab walkthrough</summary>
      <video
        controls
        playsInline
        muted
        preload="none"
        aria-label={projects[index].title + " silent demonstration"}
        src={"/demos/" + projects[index].id + ".mp4"}
      />
      <p>
        Silent walkthrough made from the lab’s actual screen captures.{" "}
        {briefs[index][1]} {briefs[index][2]}
      </p>
    </details>
  );
}
export function Guide({ path }: { path: string }) {
  const v = views.find((item) => item.path === path)!;
  return (
    <article className="guide">
      <Views path={path} />
      <section className="intro">
        <div className="mono">
          {profile.name} / {v.title} view
        </div>
        <h1>{v.lead}</h1>
        <p>{v.text}</p>
        {v === views[3] && (
          <div className="homeFiles noPrint">
            <Resume />
            <a href="/credentials/">
              Certificates &amp; achievements <ArrowRight size={15} />
            </a>
          </div>
        )}
      </section>
      {path === views[3].path && (
        <div className="strip">
          {education.map(([name, detail]) => (
            <p key={name}>
              <b>{name}</b> · {detail}
            </p>
          ))}
        </div>
      )}
      <div className="guided">
        {v.ids.map((id) => {
          const p = projects.find((a) => a.id === id)!;
          const i = projects.indexOf(p);
          return (
            <a href={"/projects/" + p.id + "/"} key={id}>
              <div>
                <small className="mono">{p.category[0]}</small>
                <h3>{p.title}</h3>
              </div>
              <p>
                {path === views[2].path ? p.limit : briefs[i]?.[2] || p.summary}
              </p>
              <ArrowUpRight />
            </a>
          );
        })}
      </div>
      <div className="actions">
        <a className="primary" href={v.target}>
          {v.next} <ArrowRight size={16} />
        </a>
        <a href="/contact/" className="secondary">
          Contact
        </a>
      </div>
      <div className="printOnly">
        {profile.github} · {profile.linkedin}
      </div>
    </article>
  );
}
export function Research() {
  const questions = [
    [
      "banking",
      "How does an error cost change a decision?",
      "Evaluate a logistic model on a held-out sample. Keep the confusion counts fixed and vary each cost.",
      "Compare the resulting costs with the always-negative baseline. Repeat on another simulated population to test sensitivity.",
    ],
    [
      "vision",
      "Can preprocessing change a prediction?",
      "Send the same synthetic input through two channel conventions. Keep the network and image fixed.",
      "Evaluate classes separately and report a confusion matrix once dataset rights and split details are verified.",
    ],
    [
      "maps",
      "When does displacement harm a map?",
      "Measure overlap counts before and after the displacement loop on a small WKT fixture.",
      "Record topology breaks and displacement distance alongside the overlap count.",
    ],
    [
      "5g",
      "How could a management plane be evaluated?",
      "Separate configuration, monitoring and display in the lab architecture. Keep real network access outside the public demo.",
      "Use an authorized simulator to measure recovery time after a dropped session. This is a proposed evaluation.",
    ],
  ];
  return (
    <>
      <section className="intro">
        <div className="mono">Research interests</div>
        <h1>Questions behind the projects</h1>
        <p>
          Project methods, known limits and proposed experiments. These notes
          describe learning and prototype work.
        </p>
      </section>
      {questions.map(([id, title, method, next], i) => (
        <section key={id} className="band bio">
          <div className="mono">
            0{i + 1} / {projects.find((p) => p.id === id)?.title}
          </div>
          <div>
            <h2>{title}</h2>
            <p>{method}</p>
            <p>
              <b>Next experiment.</b> {next}
            </p>
            <a className="link" href={"/projects/" + id + "/"}>
              Read the study <ArrowRight size={16} />
            </a>
          </div>
        </section>
      ))}
    </>
  );
}
export function Activity() {
  if (!activity.length) return null;
  return (
    <section className="band bio">
      <div className="mono">GitHub snapshot</div>
      <div>
        <h2>Repository updates</h2>
        <p>
          Latest recorded commit dates for selected public repositories, checked
          27 December 2026.
        </p>
        {activity.map((item) => {
          const p = projects.find((x) => x.id === item.id)!;
          return (
            <a
              key={p.id}
              className="commit"
              href={p.source + "/commit/" + item.ref}
            >
              <GitCommitHorizontal size={20} />
              <div>
                {p.id === "maps" ? "CartoDisplace" : p.title}
                <small>
                  {item.date} · {item.ref}
                </small>
              </div>
              <ArrowUpRight size={18} />
            </a>
          );
        })}
      </div>
    </section>
  );
}
export function Directions() {
  return (
    <div className="directions">
      <a href="/research/">
        <BookOpen size={19} />
        Research notes
        <ArrowRight size={17} />
      </a>
      <a href="/ask/">
        <MessagesSquare size={19} />
        Ask Bharadwaj
        <ArrowRight size={17} />
      </a>
    </div>
  );
}
const prompts = [
  "Which projects use machine learning?",
  "What did you do at Kantar?",
  "Show me Python projects",
  "How did you test the banking model?",
  "What is your education?",
  "Which projects use data engineering?",
];
function findAnswers(question: string) {
  const q = question.trim().toLowerCase();
  if (!q) return [];
  const words =
    q
      .replace(/résumé/g, "resume")
      .replace(/machine learning/g, "ml")
      .replace(/deep learning/g, "cnn")
      .replace(/data engineering/g, "etl")
      .replace(/power bi/g, "powerbi")
      .replace(/kantar|microsoft fabric|pyspark/g, "professional")
      .match(/[a-z0-9+#]+/g)
      ?.filter(
        (s) =>
          ![
            "tell",
            "me",
            "you",
            "your",
            "what",
            "at",
            "the",
            "are",
            "can",
            "about",
            "with",
            "show",
            "project",
            "projects",
            "use",
            "uses",
            "using",
            "which",
            "does",
            "do",
            "how",
            "did",
            "is",
            "a",
            "an",
            "in",
            "for",
            "and",
            "where",
            "on",
            "have",
          ].includes(s),
      ) || [];
  const pages = [
    [
      "Retail pipeline and replay checks",
      "Run a local SQLite pipeline and inspect sales by region across 1,200 synthetic orders.",
      "/projects/commerce/",
      "retail pipeline sqlite replay ETL",
    ],
    [
      "Role-specific résumés",
      "Choose an engineering, analytics, software or ML focus and download a one-page résumé.",
      "/overview/",
      "hiring recruiter roles resumes",
    ],
    [
      "Certificates and achievements",
      "I earned the Salesforce Agentforce Specialist and HackerRank Python (Basic) credentials and placed 33rd in NxtWave’s advanced DSA CodeVerse contest #23.",
      "/credentials/",
      "certifications certification certificate credentials rank workshops hackathon masai awards",
    ],
    [
      "Résumé (PDF)",
      "Read my one-page résumé with selected projects, skills, experience and education.",
      resumePath,
      "resume cv download",
    ],
    [
      "Experience at Kantar",
      experience.join(" "),
      "/experience/",
      "professional powerbi job experience career internship work reporting analytics",
    ],
    [
      "Education and training",
      education.flat().join(" "),
      "/experience/",
      "education university degree study academic courses training qualification",
    ],
    [
      "Research interests",
      "Read about experimental design, limits and next steps across four project areas.",
      "/research/",
      "research studies experiments",
    ],
    [
      "Recruiter overview",
      "Applied machine learning, data analytics, data engineering and full-stack work. See four practical examples with measured outcomes.",
      "/overview/",
      "hire consider recruiter skills strengths role fit capabilities",
    ],
    [
      "Get in touch",
      "Connect through the professional profile links on the contact page.",
      "/contact/",
      "connect contact linkedin github",
    ],
    ...projects.map((p, i) => [
      p.title,
      briefs[i]?.[2] || p.summary,
      "/projects/" + p.id + "/",
      p.category.join(" ") +
        " " +
        p.tech.join(" ") +
        " " +
        p.summary +
        " " +
        p.sections.flat().join(" "),
    ]),
  ];
  return pages
    .map(([title, text, path, keywords]) => {
      const data = (title + " " + text + " " + keywords)
        .toLowerCase()
        .split(/[^a-z0-9+#]+/);
      const score = words.reduce(
        (a, w) =>
          a +
          (data.includes(w) ? (title.toLowerCase().includes(w) ? 10 : 1) : 0),
        0,
      );
      return { title, text, path, score };
    })
    .filter((x) => x.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
export function Ask() {
  const [q, set] = useState("");
  const matches = findAnswers(q);
  return (
    <>
      <section className="intro">
        <div className="mono">Portfolio guide</div>
        <h1>Ask Bharadwaj</h1>
        <p>
          Search approved project notes and professional information. This local
          search uses keyword matching, no language model, and sends no queries
          to a server.
        </p>
      </section>
      <section className="ask">
        <label className="searchLine">
          <Search size={20} />
          <input
            type="search"
            aria-label="Ask about the portfolio"
            maxLength={180}
            value={q}
            onChange={(e) => set(e.target.value)}
            placeholder="Ask about a project, skill or experience…"
          />
        </label>
        <div className="options">
          {prompts.map((t) => (
            <button key={t} onClick={() => set(t)}>
              {t}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {matches.map(({ title, text, path }) => (
            <a key={path} className="answer" href={path}>
              <h3>
                {title} <ArrowUpRight size={17} />
              </h3>
              <p>{text}</p>
            </a>
          ))}
          {q.trim() && !matches.length && (
            <p>No supported answer found. Try a technology or project name.</p>
          )}
        </div>
      </section>
    </>
  );
}
export function Share() {
  const [state, set] = useState("");
  return (
    <div className="share">
      <button
        className="link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(profile.linkedin);
            set("Profile link copied");
          } catch {
            set(profile.linkedin);
          }
        }}
      >
        {state === "Profile link copied" ? (
          <Check size={16} />
        ) : (
          <Copy size={16} />
        )}
        Copy LinkedIn link
      </button>
      <p aria-live="polite">{state}</p>
    </div>
  );
}
