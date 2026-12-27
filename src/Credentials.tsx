import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Download,
  Expand,
  X,
} from "lucide-react";

export const resumePath = "/Bharadwaj-Resume.pdf";
export function Resume() {
  return (
    <a className="cvLink" href={resumePath} download>
      <Download size={17} />
      Download résumé <small>PDF</small>
    </a>
  );
}
export function Portrait({ large = false }: { large?: boolean }) {
  return (
    <img
      className={large ? "profileImage" : "avatar"}
      src="/portrait.webp"
      alt={large ? "Vaniganipalli Bharadwaj" : ""}
      width="720"
      height="710"
    />
  );
}
const records = [
  [
    "agentforce",
    "Agentforce Specialist",
    "Salesforce",
    "Dec 2025",
    "Certifications",
    "Salesforce Certified Agentforce Specialist",
  ],
  [
    "dsa",
    "Rank 33 · DSA CodeVerse",
    "NxtWave",
    "Oct 2025",
    "Competitions",
    "Advanced division, Bi-weekly Contest #23",
  ],
  [
    "hackerrank",
    "Python (Basic)",
    "HackerRank",
    "Nov 2024",
    "Certifications",
    "Passed the Python skills certification test",
  ],
  [
    "mcp",
    "Model Context Protocol",
    "NxtWave",
    "Aug 2025",
    "Workshops",
    "Project on connecting AI tools through MCP servers",
  ],
  [
    "masai",
    "xto10x Hackathon",
    "Masai",
    "",
    "Competitions",
    "Participation in the third edition of the hackathon",
  ],
  [
    "outskill",
    "Generative AI Mastermind",
    "Outskill",
    "",
    "Courses",
    "Certificate of completion",
  ],
  [
    "nxtcode",
    "NxtCode AI-Powered Challenge",
    "NxtWave",
    "Feb 2025",
    "Competitions",
    "Completed the five-day milestone in 25 Under 5",
  ],
  [
    "pymongo",
    "PyMongo case study",
    "Infosys Springboard",
    "Dec 2024",
    "Courses",
    "Aggregating customer data for a bank",
  ],
  [
    "mongodb",
    "MongoDB",
    "Infosys Springboard",
    "Dec 2024",
    "Courses",
    "Course completion in document databases",
  ],
  [
    "algorithms",
    "Data structures and algorithms",
    "Infosys Springboard",
    "Apr 2024",
    "Courses",
    "Introduction to data structures and algorithms in Java",
  ],
  [
    "coincent",
    "Artificial Intelligence with Python",
    "Coincent",
    "2024",
    "Courses",
    "Programme participation and completion",
  ],
  [
    "genai",
    "Generative AI Mega Workshop 2.0",
    "NxtWave",
    "Sep 2024",
    "Workshops",
    "Created a product pitch using more than ten AI tools",
  ],
  [
    "java",
    "Java fundamentals",
    "Scaler Topics",
    "Apr 2024",
    "Courses",
    "Completed 12 modules of Mastering the Fundamentals",
  ],
  [
    "python",
    "Programming foundations",
    "NxtWave",
    "Dec 2024",
    "Courses",
    "Programming Foundations with Python",
  ],
  [
    "responsive",
    "Responsive websites",
    "NxtWave",
    "Aug 2024",
    "Courses",
    "Build Your Own Responsive Website",
  ],
  [
    "dynamic",
    "Dynamic web applications",
    "NxtWave",
    "Dec 2024",
    "Courses",
    "Build Your Own Dynamic Web Application",
  ],
  [
    "design",
    "UI/UX Mega Workshop",
    "NxtWave",
    "Dec 2024",
    "Workshops",
    "Participation in the user interface and experience design workshop",
  ],
  [
    "basics",
    "Python Basic Programs",
    "Great Learning Academy",
    "Dec 2024",
    "Courses",
    "Completed an introductory course on writing Python programs",
  ],
];
const image = (id: string) => "/credentials/" + id + ".webp";
export function Credentials() {
  const [category, setCategory] = useState("All");
  const [selected, pick] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = records.filter((r) => category === "All" || r[4] === category);
  const [id, title, issuer, date, , detail] = list[selected] || list[0];
  function move(offset: number) {
    pick((i) => (i + offset + list.length) % list.length);
  }
  return (
    <>
      <section className="intro recordsIntro">
        <div className="mono">Experience / Credentials</div>
        <h1>Certificates &amp; achievements</h1>
        <p>
          My work outside the classroom spans programming contests, professional
          certifications and practical workshops. Open a preview to see the
          relevant part of each certificate.
        </p>
        <Resume />
      </section>
      <div
        className="credentialTabs"
        role="group"
        aria-label="Filter credentials"
      >
        {["All", ...new Set(records.map((r) => r[4]))].map((key) => (
          <button
            key={key}
            aria-pressed={key === category}
            onClick={() => {
              setCategory(key);
              pick(0);
            }}
          >
            {key}
          </button>
        ))}
        <span role="status">
          {list.length} of {records.length}
        </span>
      </div>
      <section className="credentialGrid" aria-label="Credential previews">
        {list.map(([key, name, org, when, kind, description], i) => (
          <article key={key}>
            <a
              className="certificate"
              href={image(key)}
              aria-label={"Preview " + name}
              onClick={(e) => {
                if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
                e.preventDefault();
                pick(i);
                dialog.current?.showModal();
              }}
            >
              <img src={image(key)} loading={i < 3 ? "eager" : "lazy"} alt="" />
              <span>
                <Expand size={16} />
              </span>
            </a>
            <div className="recordMeta">
              {org}
              {when ? " · " + when : ""}
            </div>
            <h2>{name}</h2>
            <p>{description}</p>
            {kind === "Certifications" && key === "agentforce" && (
              <a
                href="https://trailhead.salesforce.com/credentials/verification"
                className="link"
              >
                Salesforce lookup <ArrowUpRight size={15} />
              </a>
            )}
          </article>
        ))}
      </section>
      <dialog
        className="viewer"
        aria-labelledby="docTitle"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div>
          <div className="viewerLine">
            <span>
              {issuer}
              {date ? " · " + date : ""}
            </span>
            <button
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <img src={image(id)} alt={title + " certificate excerpt"} />
          <div aria-live="polite">
            <h2 id="docTitle">{title}</h2>
            <p>{detail}</p>
          </div>
          <div className="viewerLine">
            <button aria-label="Previous certificate" onClick={() => move(-1)}>
              <ArrowLeft size={19} />
            </button>
            <span>
              {selected + 1} / {list.length}
            </span>
            <button aria-label="Next certificate" onClick={() => move(1)}>
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
