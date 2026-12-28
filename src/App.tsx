import {
  roles,
  Hiring,
  Achievements,
  highlights,
  Retail,
  Tour,
} from "./Hiring";
import { Architecture } from "./Architecture";
import {
  Guide,
  Views,
  Brief,
  Walkthrough,
  Activity,
  Directions,
  Research,
  Ask,
  Share,
  views,
  briefs,
} from "./Guides";
import { Resume, Portrait, Credentials, resumePath } from "./Credentials";
import { Reporting } from "./Experiments";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Search,
  Menu,
  X,
  Sun,
  Moon,
  BriefcaseBusiness,
  ChevronDown,
  Network,
  Database,
  Workflow,
  Code2,
  ScanLine,
  ChartNoAxesCombined,
  BrainCircuit,
  BookOpen,
  Mail,
  Globe,
  Terminal,
  Boxes,
  SlidersHorizontal,
  Users,
  FileSpreadsheet,
  Cloud,
  GraduationCap,
  Radio,
  Receipt,
  FolderSearch,
  Monitor,
  TextSearch,
  Share2,
} from "lucide-react";
import projects from "./projects.json";
import { Terrain } from "./Terrain";
import { Lab, labNames } from "./Labs";
import { profile, experience, education } from "./profile";
type Project = (typeof projects)[number];
const nav = [
  ["Home", "/"],
  ["Work", "/work/"],
  ["Lab", "/lab/"],
  ["Projects", "/projects/"],
  ["Experience", "/experience/"],
  ["Research", "/research/"],
  ["About", "/about/"],
];
const url = (p: Project) => "/projects/" + p.id + "/";
const laburl = (i: number) => "/lab/" + projects[i].id + "/";
const github = profile.github;
function Logo() {
  return (
    <a href="/" aria-label="VB home" className="logo">
      <svg viewBox="0 0 65 40" fill="currentColor" aria-hidden="true">
        <path d="M0 4h9l10 23L29 4h9L23 37h-8zM41 4h10q15 0 9 15 10 7 1 15-3 3-11 3H27l3.5-7H51q8 0 3-6H34l3-7h13q6 0 3-5l-2-1H38z" />
      </svg>
    </a>
  );
}
function Header({ path }: { path: string }) {
  const [menu, toggle] = useState(false),
    [dark, set] = useState(false),
    [q, query] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  function open() {
    query("");
    dialog.current?.showModal();
    dialog.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    set(document.documentElement.dataset.theme === "dark");
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const options = [
    ...nav,
    ["Contact", "/contact/"],
    [
      "Certificates & achievements",
      "/credentials/",
      "credentials certifications salesforce agentforce dsa rank 33 hackathon masai python hackerrank",
    ],
    ["Résumé (PDF)", resumePath, "resume download cv"],
    ...roles
      .slice(1)
      .map((r) => [r.name + " recruiter guide", r.path, "hiring resume"]),
    ...views.map((v) => [v.title + " overview", v.path]),
    ["Ask Bharadwaj", "/ask/"],
    ...projects.map((p) => [p.title, url(p), p.tech.join(" ")]),
    ...labNames.map((s, i) => [s, laburl(i)]),
  ].filter((a) =>
    (a[0] + " " + (a[2] || "")).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap top">
          <Logo />
          <nav className={menu ? "open" : ""} id="nav">
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                aria-current={
                  path === href || (href !== "/" && path.startsWith(href))
                    ? "page"
                    : undefined
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              onClick={open}
              aria-label="Search site"
              title="Search (Ctrl or ⌘ K)"
            >
              <Search size={19} />
            </button>
            <button
              aria-label={dark ? "Use light theme" : "Use dark theme"}
              onClick={() => {
                set(!dark);
                const v = dark ? "light" : "dark";
                document.documentElement.dataset.theme = v;
                try {
                  localStorage.setItem("theme", v);
                } catch {
                  /* Storage is optional. */
                }
              }}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <a href="/contact/" className="contactBtn">
              Contact <ArrowUpRight size={16} />
            </a>
            <button
              className="mobile"
              aria-expanded={menu}
              aria-controls="nav"
              aria-label="Toggle menu"
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        aria-label="Site search"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="searchLine">
            <Search />
            <input
              aria-label="Search pages and projects"
              placeholder="Find a page, project or tool"
              value={q}
              onChange={(e) => query(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && options.length)
                  location.assign(options[0][1]);
              }}
            />
            <button
              onClick={() => dialog.current?.close()}
              aria-label="Close search"
            >
              <X />
            </button>
          </div>
          <div className="results">
            {options.map(([name, href]) => (
              <a key={href} href={href}>
                {name}
                <ArrowUpRight size={16} />
              </a>
            ))}
            {!options.length && (
              <p>No matches. Try a technology like Python.</p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="link" href={href}>
      {children}
      <ArrowRight size={17} />
    </a>
  );
}
function Foot() {
  return (
    <footer>
      <div className="wrap">
        <div className="row">
          <div>
            <div className="mono">Contact</div>
            <h2>Let’s talk engineering.</h2>
          </div>
          <a href="/contact/" className="primary">
            Get in touch <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="row bottom">
          <Logo />
          <span>{profile.name}</span>
          <a href="/credentials/">Credentials</a>
          <a href="/ask/">Ask Bharadwaj</a>
          <a href="/overview/">Recruiter overview</a>
          <a href={profile.linkedin}>
            LinkedIn <ArrowUpRight size={14} />
          </a>
          <a href={github}>
            GitHub <ArrowUpRight size={14} />
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
function Intro({
  tag,
  title,
  desc,
}: {
  tag: string;
  title: string;
  desc: string;
}) {
  return (
    <section className="intro">
      <div className="mono">{tag}</div>
      <h1>{title}</h1>
      <p>{desc}</p>
    </section>
  );
}
function Gallery({ count = 6 }: { count?: number }) {
  return (
    <div className="gallery">
      {[0, 4, 1, 3, 2, 5]
        .slice(0, count)
        .map((i) => projects[i])
        .map((p, i) => (
          <a key={p.id} className="project" href={url(p)}>
            <div className="cover">
              <img src={p.art} alt="" loading="lazy" width="960" height="560" />
              <span className="number">
                0{i + 1} / {p.category[0]}
              </span>
            </div>
            <h3>
              {p.title}
              <ArrowUpRight />
            </h3>
            <p>{p.summary}</p>
            <p className="resultLine">{highlights[p.id]}</p>
            <div className="tech">{p.tech.slice(0, 3).join("   /   ")}</div>
          </a>
        ))}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="copy">
          <div className="identity">
            <Portrait />
            {profile.name}
          </div>
          <h1>
            Applied AI &amp;
            <br />
            Data Engineer<span>.</span>
          </h1>
          <p>
            I’m an AI and Machine Learning graduate with data analytics
            experience at Kantar. I build pipelines and test models using
            Python, SQL and PySpark.
          </p>
          <div className="actions">
            <a className="primary" href="/work/">
              View selected work <ArrowRight size={18} />
            </a>
            <a className="secondary" href="/overview/">
              <BriefcaseBusiness size={18} />
              Recruiter overview
            </a>
          </div>
          <div className="homeFiles">
            <Resume />
            <a href="/credentials/">
              Credentials <ArrowRight size={15} />
            </a>
          </div>
        </div>
        <Terrain />
      </section>
      <section className="career">
        <div>
          <div className="mono">Industry experience</div>
          <h2>Data Analytics Intern · Kantar</h2>
        </div>
        <div>
          <p>{experience[0]}</p>
          <Link href="/experience/">Experience &amp; education</Link>
        </div>
      </section>
      <Tour />
      <Views />
      <section className="band selected">
        <div className="row">
          <h2>Selected work</h2>
          <Link href="/work/">View all work</Link>
        </div>
        <Gallery count={5} />
        <Directions />
      </section>
      <section className="band labPreview">
        <div>
          <div className="mono">Engineering lab</div>
          <h2>Test a decision.</h2>
          <p>
            What happens when a missed default costs eight times as much as a
            false alarm? Explore the trade-off across 240 fictional accounts.
          </p>
          <Link href="/lab/">Explore six experiments</Link>
        </div>
        <Lab index={0} />
      </section>
      <Achievements />
      <Skills />
      <section className="band row">
        <h2>Explore {projects.length} project families</h2>
        <a href="/projects/" className="secondary">
          Open explorer <ArrowRight size={17} />
        </a>
      </section>
    </>
  );
}
function Skills() {
  const skills = [
    "Python",
    "TensorFlow",
    "JavaScript",
    "MongoDB",
    "OpenCV",
    "SQL",
    "ETL",
    "React",
    "TypeScript",
    "FastAPI",
    "PostgreSQL",
    "Express",
    "Microsoft Fabric",
    "PySpark",
    "Power BI",
  ];
  const [skill, select] = useState("Python");
  const matches = projects.filter((p) => p.tech.includes(skill));
  return (
    <section className="band skills">
      <h2>Technical capabilities</h2>
      <p>Choose a skill to find the work behind it.</p>
      <div className="options">
        {skills.map((s) => (
          <button key={s} aria-pressed={s === skill} onClick={() => select(s)}>
            {s}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="skillList">
        {["Python", "JavaScript", "MongoDB"].includes(skill) && (
          <a href="/credentials/">
            {skill === "Python"
              ? "HackerRank · Python (Basic)"
              : skill === "MongoDB"
                ? "Infosys Springboard · MongoDB"
                : "NxtWave · Dynamic Web Application"}
            <small>Credential</small>
            <ArrowUpRight size={16} />
          </a>
        )}
        {matches.map((p) => (
          <a href={url(p)} key={p.id}>
            {p.title} <small>{p.status}</small>
            <ArrowUpRight size={16} />
          </a>
        ))}
        {["Microsoft Fabric", "PySpark", "Power BI"].includes(skill) && (
          <a href="/experience/">
            {skill} at Kantar <small>Professional experience</small>
            <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </section>
  );
}
function LabPage({ path }: { path: string }) {
  const index = Math.max(
    0,
    projects.slice(0, 6).findIndex((_, i) => path === laburl(i)),
  );
  return (
    <>
      <Intro
        tag="Engineering lab"
        title="Six working examples."
        desc="Replay recorded results and try small simulations. Each experiment runs in this page with sample data."
      />
      <section className="labLayout">
        <label className="smallLab">
          Choose an experiment
          <select
            value={index}
            onChange={(e) => location.assign(laburl(+e.target.value))}
          >
            {labNames.map((name, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <div className="labnav">
          {labNames.map((s, i) => (
            <a
              aria-current={i === index ? "page" : undefined}
              key={s}
              href={laburl(i)}
            >
              <span>0{i + 1}</span>
              {s}
            </a>
          ))}
        </div>
        <div>
          <Lab index={index} />
          <Link href={url(projects[index])}>Read the case study</Link>
        </div>
      </section>
    </>
  );
}
const icons = [
  Mail,
  Network,
  ChartNoAxesCombined,
  Boxes,
  Monitor,
  Receipt,
  TextSearch,
  FolderSearch,
  Cloud,
  GraduationCap,
  Terminal,
  Database,
  ScanLine,
  Share2,
  BookOpen,
  BrainCircuit,
  Radio,
  Workflow,
  FileSpreadsheet,
  Globe,
  Users,
];
function Thumb({ p }: { p: Project }) {
  const i = projects.indexOf(p) - 6;
  const Icon = icons[i] || Code2;
  return p.art ? (
    <img className="thumb" src={p.art} alt="" />
  ) : (
    <span className={"thumb icon shade" + (i % 4)}>
      <Icon size={30} strokeWidth={1.5} />
    </span>
  );
}
const filters = ["category", "tech", "status"] as const;
function Explorer() {
  const [q, setQ] = useState(""),
    [filter, setFilter] = useState(["", "", ""]);
  const visible = projects.filter(
    (p) =>
      [p.title, p.summary, ...p.tech, ...p.category, p.status]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()) &&
      filters.every(
        (k, i) =>
          !filter[i] ||
          (k === "status" ? p[k] === filter[i] : p[k].includes(filter[i])),
      ),
  );
  function reset() {
    setQ("");
    setFilter(["", "", ""]);
  }
  return (
    <>
      <Intro
        tag="Project explorer"
        title="Project index"
        desc="Search by problem, technology or field. Related implementations share one project page."
      />
      <section className="filter">
        <label className="searchLine">
          <Search size={19} />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        {filters.map((field, i) => (
          <label key={field}>
            <select
              aria-label={field}
              value={filter[i]}
              onChange={(e) =>
                setFilter(filter.map((v, j) => (i === j ? e.target.value : v)))
              }
            >
              <option value="">
                {["All categories", "All technologies", "All statuses"][i]}
              </option>
              {Array.from(new Set(projects.flatMap((p) => p[field])))
                .sort()
                .map((s) => (
                  <option key={s}>{s}</option>
                ))}
            </select>
            <ChevronDown size={16} />
          </label>
        ))}
      </section>
      <div className="row counter">
        <span aria-live="polite">
          {visible.length} of {projects.length} project families
        </span>
        <button onClick={reset}>
          <SlidersHorizontal size={16} /> Reset filters
        </button>
      </div>
      <div className="listing">
        {visible.map((p) => (
          <a key={p.id} href={url(p)}>
            <Thumb p={p} />
            <div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <small>{p.tech.join(" · ")}</small>
            </div>
            <span>{p.status}</span>
            <ArrowUpRight size={22} />
          </a>
        ))}
        {!visible.length && (
          <p>No matching projects. Reset the filters or try another search.</p>
        )}
      </div>
    </>
  );
}
function Case({ p }: { p: Project }) {
  const i = projects.indexOf(p),
    next = projects[(i + 1) % projects.length],
    extraShot = ["drive", "pricing", "netconf", "voltage"].includes(p.id),
    shot = extraShot || ["banking", "rowlens", "events", "maps"].includes(p.id);
  return (
    <article>
      <a href="/projects/" className="link back">
        <ArrowLeft size={16} /> Project index
      </a>
      <Intro tag={p.category.join(" / ")} title={p.title} desc={p.summary} />
      <div className="caseBody">
        <aside>
          {!p.art && <Thumb p={p} />}
          <b>{p.status}</b>
          <p>{p.tech.join(" · ")}</p>
          <small>Reviewed {p.checked}</small>
          {p.demo && (
            <a className="primary" href={p.demo}>
              {p.demo.includes("streamlit") ? "Open Streamlit" : "Open demo"}{" "}
              <ArrowUpRight size={16} />
            </a>
          )}
          {p.source && (
            <a className="secondary" href={p.source}>
              {p.id === "maps" ? "CartoDisplace source" : "GitHub source"}{" "}
              <ArrowUpRight size={16} />
            </a>
          )}
          {p.demo && (
            <small>
              External demo. Free hosts may need time to wake or request
              sign-in. Use fictional data only.
            </small>
          )}
        </aside>
        <div className="story">
          {i < 6 && <Brief index={i} />}
          {p.art && (
            <figure>
              <img
                className="art"
                width="960"
                height="560"
                src={p.art}
                alt=""
              />
              <figcaption>Concept illustration · {p.category[0]}</figcaption>
            </figure>
          )}
          {i < 6 && <Architecture id={p.id} />}
          {p.sections.map(([name, text], j) => (
            <div key={name}>
              <h2>{name}</h2>
              <p>{text}</p>
              {i < 6 && j === 1 && <Lab index={i} />}
            </div>
          ))}
          {p.id === "commerce" && <Retail />}
          {i < 6 && <Walkthrough index={i} />}
          {shot && (
            <figure>
              <a href={"/art/" + p.id + ".png"}>
                <img
                  src={"/art/" + p.id + ".png"}
                  alt={
                    p.title + " application screenshot, open full resolution"
                  }
                  loading="lazy"
                  width={extraShot ? 1280 : 1320}
                  height={extraShot ? 800 : 825}
                />
              </a>
              <figcaption>
                Application screenshot · {extraShot ? "27 Dec 2026" : p.checked}
              </figcaption>
            </figure>
          )}
          <div className="limitations">
            <h3>Limitations</h3>
            <p>{p.limit}</p>
            {i < 6 && (
              <p>
                <b>Next test.</b> {briefs[i][3]}
              </p>
            )}
          </div>
          <Link href={url(next)}>Next project · {next.title}</Link>
        </div>
      </div>
    </article>
  );
}
function Experience() {
  return (
    <>
      <Intro
        tag="Experience"
        title="From data to reporting"
        desc="My experience spans data preparation, quality checks and the dashboards people use to understand the results."
      />
      <section className="band bio">
        <div className="mono">Professional experience</div>
        <div>
          <h2>Kantar</h2>
          <h3>Data Analytics Intern</h3>
          {experience.map((s) => (
            <p key={s}>{s}</p>
          ))}
          <Link href="/projects/commerce/">A related synthetic project</Link>
        </div>
      </section>
      <Reporting />
      <section className="band bio timeline">
        <div className="mono">Education & training</div>
        <div>
          {education.map(([name, description]) => (
            <div className="school" key={name}>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band bio">
        <div className="mono">Beyond the classroom</div>
        <div>
          <h2>Competitions &amp; credentials</h2>
          <h3>Rank 33 in DSA CodeVerse</h3>
          <p>
            I placed 33rd in the advanced division of NxtWave’s bi-weekly
            programming contest #23 in October 2025.
          </p>
          <h3>Buildathons &amp; hackathons</h3>
          <p>
            I took part in the OpenAI Academy × NxtWave Buildathon and a 48-hour
            hackathon with Masai School.
          </p>
          <h3>Salesforce Certified Agentforce Specialist</h3>
          <p>
            I earned this certification in December 2025. My other coursework
            includes Python, MongoDB and the Model Context Protocol.
          </p>
          <Link href="/credentials/">Browse certificates and achievements</Link>
        </div>
      </section>
    </>
  );
}
function About({ overview = false }: { overview?: boolean }) {
  return (
    <>
      <div className="profileLead">
        <div>
          <Intro
            tag={overview ? "Recruiter overview" : "About"}
            title={profile.name}
            desc={
              overview
                ? "Applied AI & Data Engineer · Machine learning, data analytics, data engineering and full-stack development."
                : "I build tools for people who need to understand a result before they act on it."
            }
          />
          <div className="homeFiles">
            <Resume />
            <a href="/credentials/">
              View credentials <ArrowRight size={15} />
            </a>
          </div>
        </div>
        <Portrait large />
      </div>
      <section className="band bio">
        <div className="mono">{overview ? "Experience" : "How I work"}</div>
        <div>
          <h2>
            {overview
              ? "Data analytics at Kantar"
              : "I start with a testable question."}
          </h2>
          <p>
            {overview
              ? experience[0]
              : "Can a spreadsheet keep the zeros in a customer ID? Does an event booking survive a reload? Could a model get the wrong answer because two color channels changed places? These questions shape the tools I build."}
          </p>
          <p>
            {overview
              ? "My project work connects Python modeling, SQL pipelines and browser applications. The four studies below show how I check assumptions and communicate limitations."
              : "At Kantar, I worked on data transformation, validation and reporting. In my own projects, I use small examples to make the behavior of a larger system easier to inspect."}
          </p>
          <Link href="/experience/">Experience & education</Link>
        </div>
      </section>
      {overview ? (
        <section className="band">
          <h2>Four projects to start with</h2>
          <div className="skillList">
            {projects.slice(0, 4).map((p) => (
              <a key={p.id} href={url(p)}>
                {p.title}
                <small>{p.category[0]}</small>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </section>
      ) : (
        <Skills />
      )}
      <Social />
      <Activity />
      <Directions />
    </>
  );
}
function Social() {
  return (
    <div className="actions social">
      <a className="primary" href={profile.linkedin}>
        Connect on LinkedIn <ArrowUpRight size={18} />
      </a>
      <a className="secondary" href={github}>
        GitHub profile <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
function Page({ path }: { path: string }) {
  if (roles.some((r) => r.path === path))
    return (
      <>
        <Views path="/overview/" />
        <Hiring path={path} />
      </>
    );
  if (views.some((v) => v.path === path)) return <Guide path={path} />;
  if (path === "/research/") return <Research />;
  if (path === "/ask/") return <Ask />;
  if (path === "/") return <Home />;
  if (path === "/work/")
    return (
      <>
        <Intro
          tag="Selected work"
          title="Six engineering studies"
          desc="From a statistical decision to a persistent booking, each study pairs a design choice with a test you can inspect."
        />
        <Gallery />
        <Link href="/projects/">Explore all projects</Link>
      </>
    );
  if (path.startsWith("/lab/")) return <LabPage path={path} />;
  if (path === "/projects/") return <Explorer />;
  const p = projects.find((p) => url(p) === path);
  if (p) return <Case p={p} />;
  if (path === "/credentials/") return <Credentials />;
  if (path === "/experience/") return <Experience />;
  if (path === "/about/") return <About />;
  if (path === "/contact/")
    return (
      <>
        <Intro
          tag="Contact"
          title="Get in touch."
          desc="For engineering opportunities, research or collaboration, send me a message on LinkedIn. For questions about a public project, find the source on GitHub."
        />
        <Social />
        <Resume />
        <Share />
        <Directions />
        <div className="band">
          <h2>Hiring or reviewing my work?</h2>
          <p className="contactHelp">
            Choose a focus to download a role-specific résumé or share a
            shortlist of relevant projects.
          </p>
          <Link href="/overview/">Read the recruiter overview</Link>
        </div>
      </>
    );
  return (
    <>
      <Intro
        tag="404"
        title="Page not found"
        desc="This address doesn’t match a published page."
      />
      <Link href="/">Return home</Link>
    </>
  );
}
export function App({ path }: { path: string }) {
  return (
    <>
      <Header path={path} />
      <main id="main" className="wrap">
        <Page path={path} />
      </main>
      <Foot />
    </>
  );
}
export const routes = [
  ...nav.map(([title, path]) => ({ title, path })),
  { title: "Contact", path: "/contact/" },
  { title: "Certificates & achievements", path: "/credentials/" },
  ...roles
    .slice(1)
    .map((r) => ({ title: r.title + " hiring guide", path: r.path })),
  ...views.map((v) => ({ title: v.title + " overview", path: v.path })),
  { title: "Ask Bharadwaj", path: "/ask/" },
  ...projects.map((p) => ({ title: p.title, path: url(p) })),
  ...labNames.map((title, i) => ({ title, path: laburl(i) })),
  { title: "Page not found", path: "/404/" },
];
