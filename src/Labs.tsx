import { Layers, ImportCSV, MapSwipe, Sequence, Relay } from "./Experiments";
import { useState } from "react";
import { ArrowRight, Check, Undo2 } from "lucide-react";
import projects from "./projects.json";

export const labNames = [
  "Risk threshold explorer",
  "Computer vision debugger",
  "Geospatial conflict resolver",
  "Data quality playground",
  "Data pipeline explorer",
  "Booking state simulator",
];
function Options({
  values,
  i,
  set,
}: {
  values: string[];
  i: number;
  set: (idx: number) => void;
}) {
  return (
    <div className="options">
      {values.map((s, n) => (
        <button key={s} aria-pressed={n === i} onClick={() => set(n)}>
          {s}
        </button>
      ))}
    </div>
  );
}
const confusion = [
  [24, 20, 169, 27],
  [38, 44, 145, 13],
  [45, 73, 116, 6],
];
function Risk() {
  const [i, set] = useState(0);
  const [tp, fp, tn, fn] = confusion[i];
  const [alarm, A] = useState(50),
    [miss, M] = useState(400);
  const costs = confusion.map((c) => c[1] * alarm + c[3] * miss);
  const thresholds = ["0.50", "0.30", "0.15"];
  const best = thresholds
    .filter((_, n) => costs[n] === Math.min(...costs))
    .join(" and ");
  return (
    <>
      <p>
        Lower the threshold to catch more defaults. Change the costs to see
        which of the three recorded choices fits your assumptions.
      </p>
      <div className="costs">
        <label>
          False alarm <output>₹{alarm}</output>
          <input
            aria-label="False alarm cost"
            type="range"
            min="10"
            max="300"
            step="10"
            value={alarm}
            onChange={(e) => A(+e.target.value)}
          />
        </label>
        <label>
          Missed default <output>₹{miss}</output>
          <input
            type="range"
            aria-label="Missed default cost"
            min="50"
            max="1200"
            step="50"
            value={miss}
            onChange={(e) => M(+e.target.value)}
          />
        </label>
      </div>
      <Options values={["0.50", "0.30", "0.15"]} i={i} set={set} />
      <div className="split" aria-live="polite">
        <table>
          <caption>240 test accounts</caption>
          <thead>
            <tr>
              <th>Outcome</th>
              <th>Flag</th>
              <th>Pass</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Default</th>
              <td className="good">{tp}</td>
              <td>{fn}</td>
            </tr>
            <tr>
              <th>Repaid</th>
              <td>{fp}</td>
              <td className="good">{tn}</td>
            </tr>
          </tbody>
        </table>
        <div className="stat">
          <span>Simulated cost</span>
          <strong>₹{costs[i].toLocaleString("en-IN")}</strong>
          <div className="meter">
            <i style={{ width: (costs[i] / Math.max(...costs)) * 100 + "%" }} />
          </div>
          <span>
            {((tp / (tp + fn)) * 100).toFixed(2)}% recall · {fn} missed
          </span>
        </div>
      </div>
      <div className="costchart">
        {thresholds.map((t, n) => (
          <button key={t} onClick={() => set(n)} aria-pressed={i === n}>
            <span>{t}</span>
            <i style={{ width: (costs[n] / Math.max(...costs)) * 100 + "%" }} />
            <b>₹{costs[n].toLocaleString("en-IN")}</b>
          </button>
        ))}
      </div>
      <div className="row verdict">
        <b aria-live="polite">Lowest cost · {best}</b>
        <button
          className="link"
          onClick={() => {
            A(50);
            M(400);
            set(0);
          }}
        >
          Reset costs
        </button>
      </div>
      <small>
        Original assumptions · ₹50 per false alarm, ₹400 per missed default. At
        0.15 the cost is ₹6,050, versus ₹11,800 at 0.50. Flagging nobody costs
        ₹20,400.
      </small>
    </>
  );
}
function Vision() {
  const [i, set] = useState(0);
  return (
    <>
      <p>
        The same synthetic sign goes through two preprocessing paths. Notice
        what happens when the red and blue channels swap places.
      </p>
      <Options values={["Original · RGB", "Corrected · BGR"]} i={i} set={set} />
      <div className="split">
        <div className="sign">
          <img src="/sign.png" alt="Synthetic red No entry sign input" />
          <ArrowRight />
          <img
            src="/sign.png"
            style={{ filter: i ? "none" : "url(#swap)" }}
            alt={i ? "Aligned channels" : "Swapped red and blue channels"}
          />
          <svg width="0" height="0" aria-hidden="true">
            <filter id="swap" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0 0 1 0 0 0 1 0 0 0 1 0 0 0 0 0 0 0 1 0"
              />
            </filter>
          </svg>
        </div>
        <div className="stat" aria-live="polite">
          <span>{i ? "Expected" : "Incorrect"} prediction</span>
          <strong>{i ? "No entry" : "Keep left"}</strong>
          <span>{i ? "90.90" : "59.40"}% confidence</span>
        </div>
      </div>
      <small>
        Recorded inference on one image · 59.40% for Keep left became 90.90% for
        No entry. These scores do not measure overall accuracy.
      </small>
      <Layers />
    </>
  );
}
const lines = [
  [
    [0, 0, 10, 10],
    [0, 0.5, 10, 10.5],
    [2, 8, 12, 18],
  ],
  [
    [0, 0, 10, 10],
    [-2.240968, 2.193006, 7.759032, 12.193006],
    [0.981381, 7.258369, 10.981381, 17.258369],
  ],
];
function Geo() {
  const [i, set] = useState(0),
    [n, pick] = useState(1);
  const names = ["Highway", "Road", "River"];
  return (
    <>
      <p>
        Inspect three line features from a recorded API response. The highway
        keeps its position. Lower-priority geometry moves to clear the overlap.
      </p>
      <Options
        values={["Before · 1 overlap", "After · 0 overlaps"]}
        i={i}
        set={set}
      />
      <div className="split">
        <svg
          className="map"
          viewBox="-6 -20 22 22"
          role="img"
          aria-label={
            i
              ? "Separated road and highway"
              : "Road footprint overlaps the highway"
          }
        >
          <defs>
            <pattern
              id="geoGrid"
              width="2"
              height="2"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 2V0h2"
                stroke="#84a8a4"
                strokeWidth=".04"
                fill="none"
              />
            </pattern>
          </defs>
          <rect x="-6" y="-20" width="22" height="22" fill="url(#geoGrid)" />
          {lines[i].map(([x, y, a, b], k) => (
            <g
              key={k}
              opacity={k === n ? 1 : 0.7}
              stroke={["#203b42", "#bd551b", "#158baf"][k]}
            >
              <path
                d={"M" + x + " " + -y + " L" + a + " " + -b}
                strokeWidth={[2, 1.5, 1][k]}
                opacity=".45"
              />
              <path
                d={"M" + x + " " + -y + " L" + a + " " + -b}
                strokeWidth={k === n ? 0.24 : 0.1}
                strokeDasharray={k === n ? "none" : ".4 .25"}
              />
            </g>
          ))}
        </svg>
        <div>
          <Options values={names} i={n} set={pick} />
          <p aria-live="polite">
            {names[n]} · Priority {n + 1}
            <br />
            Start (
            {lines[i][n]
              .slice(0, 2)
              .map((a) => +a.toFixed(2))
              .join(", ")}
            )<br />
            End (
            {lines[i][n]
              .slice(2)
              .map((a) => +a.toFixed(2))
              .join(", ")}
            )
          </p>
        </div>
      </div>
      <small>
        Recorded example · Rounded coordinates in sample map units. No algorithm
        runs on this page.
      </small>
      <MapSwipe lines={lines} selected={n} set={set} />
    </>
  );
}
function Quality() {
  const [history, change] = useState([0]);
  const mask = history.at(-1)!;
  const [selected, pick] = useState(0);
  function fix() {
    change([...history, mask | (selected ? 2 : 1)]);
  }
  return (
    <>
      <p>
        Review a fragile order ID and an exact duplicate. All edits are
        temporary and stay in this page.
      </p>
      <table>
        <caption aria-live="polite">
          {2 - (mask & 1) - (mask >> 1)} open issues · Fictional orders
        </caption>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Qty</th>
            <th>Review</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>00182</td>
            <td>3</td>
            <td>
              {mask & 1 ? (
                "Text ID"
              ) : (
                <button
                  className="warn"
                  aria-pressed={!selected}
                  onClick={() => pick(0)}
                >
                  Leading zeros
                </button>
              )}
            </td>
          </tr>
          <tr>
            <td>20236</td>
            <td>2</td>
            <td>Original</td>
          </tr>
          {!(mask & 2) && (
            <tr>
              <td>20236</td>
              <td>2</td>
              <td>
                <button
                  aria-pressed={!!selected}
                  className="warn"
                  onClick={() => pick(1)}
                >
                  Duplicate
                </button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <p>
        {mask === 3
          ? "Both issues resolved. Undo to review a previous change."
          : selected
            ? "Row 3 matches row 2 in every field. Remove only the copy."
            : "A numeric import might turn 00182 into 182. Preserve all five characters as text."}
      </p>
      <div className="actions">
        {mask !== 3 && (
          <button
            className="primary"
            onClick={() => {
              fix();
              pick(1 - selected);
            }}
          >
            <Check size={16} />
            {selected ? "Remove duplicate" : "Keep ID as text"}
          </button>
        )}
        <button
          className="secondary"
          disabled={history.length === 1}
          onClick={() => {
            const prior = history.at(-2)!;
            pick((prior ^ mask) === 1 ? 0 : 1);
            change(history.slice(0, -1));
          }}
        >
          <Undo2 size={16} />
          Undo
        </button>
      </div>
      <ImportCSV />
    </>
  );
}
const steps = [
  [
    "Generate",
    "Python creates fictional customers, products, orders, order items and payments. Each record has an identifier.",
  ],
  [
    "Load",
    "The ETL loader reads generated records and populates SQLite. Load parent tables before children so references can resolve.",
  ],
  [
    "Validate",
    "Orders reference customers. Order items reference orders and products. Payments reference orders. Quantities must be positive.",
  ],
  [
    "Aggregate",
    "Group orders by customer before joining summaries. Summing the same order total across multiple line items would inflate revenue.",
  ],
  [
    "Report",
    "A Streamlit dashboard displays customer lists, order trends and revenue charts. Review the date range before comparing periods.",
  ],
];
function Pipe() {
  const [i, set] = useState(0);
  return (
    <>
      <p>
        Follow one synthetic purchase from Python to a reporting view. Select a
        stage to inspect the work it does.
      </p>
      <div className="pipe">
        {steps.map(([name], n) => (
          <button key={name} aria-pressed={i === n} onClick={() => set(n)}>
            <span>0{n + 1}</span>
            {name}
          </button>
        ))}
      </div>
      <Relay i={i} />
      <div className="schema" aria-label="Database relationships">
        Customers → Orders → Payments
        <br />
        Orders → Order items ← Products
      </div>
      <p aria-live="polite">
        <b>{steps[i][0]}.</b> {steps[i][1]}
      </p>
      {i === 3 && (
        <pre>
          SELECT customer_id, SUM(total_amount) FROM orders GROUP BY customer_id
        </pre>
      )}
      <small>
        Architecture walkthrough · No warehouse connection required.
      </small>
    </>
  );
}
function Booking() {
  const [book, set] = useState(false),
    [msg, update] = useState("Ready for one reservation");
  const [saved, save] = useState(false);
  return (
    <>
      <p>
        Reserve a seat, reload the simulated view and cancel. The mock store
        lasts only while this lab is open.
      </p>
      <div className="split">
        <div className="seats" aria-hidden="true">
          {Array.from({ length: 30 }, (_, i) => (
            <i key={i} className={book && i === 29 ? "held" : ""} />
          ))}
        </div>
        <div className="stat" aria-live="polite">
          <span>Seats available</span>
          <strong>{book ? 29 : 30} / 30</strong>
          <span>{msg}</span>
        </div>
      </div>
      <div className="actions">
        <button
          className="primary"
          onClick={() => {
            set(!book);
            save(!book);
            update(book ? "Booking cancelled" : "Reservation saved");
          }}
        >
          {book ? "Cancel booking" : "Reserve seat"}
        </button>
        <button
          className="secondary"
          onClick={() => {
            set(saved);
            update(
              saved ? "Reloaded · booking found" : "Reloaded · no booking",
            );
          }}
        >
          Reload view
        </button>
      </div>
      <Sequence action={msg} saved={saved} />
      <small>
        Isolated simulation · The earlier hosted check also went from 30 to 29
        and back to 30 after cancellation.
      </small>
    </>
  );
}
const labs = [Risk, Vision, Geo, Quality, Pipe, Booking];
export function Lab({ index }: { index: number }) {
  const Demo = labs[index];
  return (
    <section className="labbox">
      <div className="mono">
        Lab 0{index + 1} / {projects[index].category[0]}
      </div>
      <h2>{labNames[index]}</h2>
      <Demo />
    </section>
  );
}
