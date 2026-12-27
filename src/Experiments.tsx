import { useState, useRef } from "react";
import { ArrowRight, Download, RotateCcw, Trash2 } from "lucide-react";
const modelStages = [
  [
    "Input",
    "32 × 32 × 3",
    "Match the channel order used for training. The diagram shows tensor shapes, not measured activations.",
  ],
  [
    "Block 1",
    "16 × 16 × 32",
    "Two 3 × 3 convolutions with 32 filters and ReLU, each followed by batch normalization. A 2 × 2 max pool halves the resolution. Training dropout is 25%.",
  ],
  [
    "Block 2",
    "8 × 8 × 64",
    "Repeat the convolution pair with 64 filters. Pool and apply 25% dropout during training.",
  ],
  [
    "Block 3",
    "4 × 4 × 128",
    "Two 128-filter convolutions with batch normalization, max pooling and 25% training dropout leave 2,048 values.",
  ],
  [
    "Dense",
    "512 units",
    "Flatten the feature maps. A fully connected ReLU layer and batch normalization precede 50% dropout in training.",
  ],
  [
    "Output",
    "43 classes",
    "Softmax assigns a score to each class. The highest score supplies a label and confidence for this input.",
  ],
];
export function Layers() {
  const [i, set] = useState(0);
  return (
    <div className="extras">
      <div className="mono">Inside the CNN</div>
      <div className="layers">
        {modelStages.map(([name], n) => (
          <button key={name} aria-pressed={i === n} onClick={() => set(n)}>
            <svg viewBox="0 0 80 78" aria-hidden="true">
              {Array.from({ length: [1, 3, 5, 7, 2, 1][n] }, (_, k) => (
                <rect
                  key={k}
                  x={10 + n * 4 + k * 3}
                  y={19 + n * 3 - k * 2}
                  width={54 - n * 7}
                  height={54 - n * 7}
                  fill="var(--aqua)"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  rx="2"
                />
              ))}
            </svg>
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <b>{modelStages[i][1]}</b>
        <p>{modelStages[i][2]}</p>
      </div>
    </div>
  );
}
const reporting = [
  [
    "Source",
    "Sample input",
    "Three fictional sales rows arrive. Order A appears twice and order B once. Each row includes a region and an amount.",
  ],
  [
    "Fabric",
    "Intake",
    "Organize the incoming rows for a repeatable refresh. Keep the original batch for comparison.",
  ],
  [
    "PySpark",
    "Transform",
    "Trim region labels and convert the amount to a number. This makes “East ” and “East” comparable.",
  ],
  [
    "Checks",
    "Validate",
    "Compare order identifiers and quantities. Review and remove the repeated copy of A before aggregating.",
  ],
  [
    "Model",
    "Measures",
    "One verified record per order gives a total of 120 + 80 = 200 units. Summing the original three rows would give 320.",
  ],
  [
    "Power BI",
    "Report",
    "Start with total sales of 200 units. Drill down to East (120) and West (80) to inspect the components.",
  ],
];
export function Reporting() {
  const [i, set] = useState(0);
  return (
    <section className="reporting">
      <div className="mono">Interactive example · Fictional data</div>
      <h2>What changed the total?</h2>
      <p>
        This independent walkthrough illustrates reporting skills using invented
        orders. It contains no employer data or internal architecture.
      </p>
      <div className="flow">
        {reporting.map(([name], n) => (
          <button key={name} aria-pressed={n === i} onClick={() => set(n)}>
            <span>0{n + 1}</span>
            {name}
          </button>
        ))}
      </div>
      <div className="split">
        <div aria-live="polite">
          <h3>{reporting[i][1]}</h3>
          <p>{reporting[i][2]}</p>
        </div>
        <div className="bars" aria-label="Fictional order totals">
          <b>{i < 3 ? "320 raw units" : "200 reviewed units"}</b>
          {["East · A", "West · B", "East · A (copy)"].map((n, j) => (
            <div key={n} className={i >= 3 && j === 2 ? "removed" : ""}>
              <span>{n}</span>
              <i style={{ width: j === 1 ? "48%" : "75%" }} />
              <strong>{j === 1 ? 80 : 120}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Sequence({
  saved,
  action,
}: {
  saved: boolean;
  action: string;
}) {
  const read = action.includes("Reloaded") || action.includes("Ready");
  const labels = read
    ? [
        "Read availability",
        "Query bookings",
        saved ? "One booking" : "No booking",
        "Show " + (saved ? 29 : 30),
      ]
    : [
        saved ? "Reserve seat" : "Cancel seat",
        saved ? "Save booking" : "Release booking",
        "Confirm change",
        "Update view",
      ];
  return (
    <div className="extras">
      <div className="mono">Request sequence · Simulated</div>
      <svg
        className="sequence"
        viewBox="0 0 460 244"
        role="img"
        aria-label={labels.join(", ")}
        key={action}
      >
        <defs>
          <marker
            id="end"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0 0L6 3 0 6Z" fill="var(--teal)" />
          </marker>
        </defs>
        {["Browser", "Express", "Postgres"].map((s, i) => (
          <g key={s}>
            <rect
              x={3 + 178 * i}
              y="7"
              width="98"
              height="38"
              rx="7"
              fill="var(--aqua)"
            />
            <text x={52 + 178 * i} y="31">
              {s}
            </text>
            <line
              x1={52 + 178 * i}
              y1="46"
              x2={52 + 178 * i}
              y2="237"
              stroke="var(--muted)"
              strokeDasharray="4 5"
            />
          </g>
        ))}
        {labels.map((s, i) => (
          <g
            key={s}
            className="trace"
            style={{ animationDelay: i * 160 + "ms" }}
          >
            <path
              d={
                "M" +
                [52, 230, 408, 230][i] +
                " " +
                (83 + i * 46) +
                "h" +
                (i < 2 ? 176 : -176)
              }
              strokeWidth="2"
              stroke="var(--teal)"
              markerEnd="url(#end)"
            />
            <text x={i === 0 || i === 3 ? 141 : 319} y={75 + i * 46}>
              {s}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
export function Relay({ i }: { i: number }) {
  const payloads = [
    ["Fictional order", "O-17", "C-04", "2 × P-08"],
    ["Load into SQLite", "orders", "order_items", "payments"],
    ["Check references", "C-04 exists", "P-08 exists", "Qty 2 > 0"],
    ["Sum by order", "2 × 25", "1 order", "50 units"],
    ["Report", "1 customer", "2 items", "50 units"],
  ];
  return (
    <div className="extras">
      <span className="mono">Trace a sample order</span>
      <div className="relay" key={i}>
        {payloads[i].map((v, n) => (
          <div
            key={n}
            className="trace"
            style={{ animationDelay: n * 120 + "ms" }}
          >
            {n > 0 && <ArrowRight size={15} />}
            {v}
          </div>
        ))}
      </div>
    </div>
  );
}
export function MapSwipe({
  lines,
  selected,
  set,
}: {
  lines: number[][][];
  selected: number;
  set: (i: number) => void;
}) {
  const [cut, change] = useState(50);
  return (
    <div className="extras">
      <div className="row">
        <b>Before</b>
        <small>Recorded geometry</small>
        <b>After</b>
      </div>
      <div className="swipe">
        <svg
          viewBox="-6 -20 22 22"
          role="img"
          aria-label="Left shows the original geometry. Right shows the displaced geometry."
        >
          <defs>
            <clipPath id="afterLine">
              <rect x={-6 + cut * 0.22} y="-20" height="22" width="22" />
            </clipPath>
          </defs>
          {lines.map((group, idx) => (
            <g key={idx} clipPath={idx ? "url(#afterLine)" : undefined}>
              <rect
                x="-6"
                y="-20"
                width="22"
                height="22"
                fill={idx ? "#e2f3ed" : "#f2f0e9"}
              />
              {Array.from({ length: 11 }, (_, k) => (
                <path
                  key={k}
                  d={"M-6 " + (-20 + k * 2) + "h22M" + (-6 + k * 2) + " -20v22"}
                  stroke="#19444c"
                  opacity=".14"
                  strokeWidth=".04"
                />
              ))}
              {group.map(([x, y, a, b], k) => (
                <path
                  key={k}
                  d={"M" + x + " " + -y + "L" + a + " " + -b}
                  stroke={["#254052", "#d06426", "#117fa2"][k]}
                  strokeWidth={[2, 1.5, 1][k]}
                  opacity={k === selected ? 0.96 : 0.57}
                />
              ))}
            </g>
          ))}
          <path
            stroke="#113e3e"
            strokeWidth=".12"
            d={"M" + (-6 + cut * 0.22) + " -20v22"}
          />
        </svg>
        <input
          type="range"
          min="0"
          max="100"
          value={cut}
          onChange={(e) => change(+e.target.value)}
          aria-label="Compare map geometry"
          aria-valuetext={cut + "% original, " + (100 - cut) + "% resolved"}
        />
      </div>
      <small>
        Drag the divider or use the arrow keys. The highway stays fixed.
      </small>
      <div className="options">
        {["All before", "Split view", "All after"].map((s, i) => (
          <button
            key={s}
            aria-pressed={cut === [100, 50, 0][i]}
            onClick={() => {
              change([100, 50, 0][i]);
              if (i !== 1) set(i === 0 ? 0 : 1);
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
// This small local reader accepts comma-separated UTF-8 with doubled quotes.
export function parseCSV(raw: string) {
  const rows: string[][] = [];
  let row: string[] = [],
    s = "",
    inQuotes = false,
    closed = false;
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  for (let j = 0; j <= text.length; j++) {
    const ch = text[j] ?? "\n";
    if (inQuotes) {
      if (ch === '"' && text[j + 1] === '"') {
        s += '"';
        j++;
      } else if (ch === '"') {
        inQuotes = false;
        closed = true;
      } else s += ch;
    } else if (ch === "," || ch === "\n") {
      row.push(s);
      s = "";
      closed = false;
      if (row.length > 20) throw Error("Use no more than 20 columns.");
      if (ch === "\n") {
        if (row.length > 1 || row[0].length) rows.push(row);
        row = [];
      }
      if (rows.length > 501) throw Error("Use no more than 500 data rows.");
    } else if (ch === '"' && !s && !closed) inQuotes = true;
    else if (closed || ch === '"')
      throw Error("Unexpected character near a quote.");
    else s += ch;
  }
  if (inQuotes) throw Error("A quoted field is incomplete.");
  if (
    rows.length < 2 ||
    rows[0].length < 2 ||
    rows.some((r) => r.length !== rows[0].length)
  )
    throw Error(
      "Include headers and at least one record with consistent columns.",
    );
  return rows;
}
function safeCSV(rows: string[][]) {
  return rows
    .map((r) =>
      r
        .map(
          (c) =>
            '"' +
            (
              (/^[\s]*[=+@-]|^[\t\r\n]|^0\d+$|^\d{16,}$/.test(c) ? "'" : "") + c
            ).replaceAll('"', '""') +
            '"',
        )
        .join(","),
    )
    .join("\r\n");
}
export function ImportCSV() {
  const [data, save] = useState<string[][]>([]),
    [past, history] = useState<string[][][]>([]),
    [error, setError] = useState(""),
    [page, go] = useState(0);
  const generation = useRef(0);
  function clear() {
    generation.current++;
    save([]);
    history([]);
    go(0);
    setError("");
  }
  async function load(f: File) {
    clear();
    const n = generation.current;
    try {
      if (f.size > 256 * 1024) throw Error("Use a file of 256 KiB or less.");
      const text = new TextDecoder("utf-8", { fatal: true }).decode(
        await f.arrayBuffer(),
      );
      if (n !== generation.current) return;
      save(parseCSV(text));
    } catch (e) {
      if (n === generation.current)
        setError(e instanceof Error ? e.message : "Could not read this file.");
    }
  }
  const seen = new Set<string>();
  const result = data.slice(1).map((r, i) => {
    const k = JSON.stringify(r),
      duplicate = seen.has(k);
    seen.add(k);
    return {
      i,
      r,
      duplicate,
      warn: r.some((c) => /^0\d+$|^\d{16,}$/.test(c)),
      blank: r.some((c) => !c.trim()),
    };
  });
  const limit = Math.max(0, Math.ceil(result.length / 8) - 1),
    current = Math.min(page, limit);
  function remove(which: number[]) {
    history([data, ...past].slice(0, 10));
    save(data.filter((_, i) => !which.includes(i - 1)));
  }
  function download() {
    const link = document.createElement("a");
    const url = URL.createObjectURL(
      new Blob([safeCSV(data)], { type: "text/csv;charset=utf-8" }),
    );
    link.href = url;
    link.download = "reviewed.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <details className="uploader">
      <summary>Inspect a local CSV</summary>
      <p>
        Use non-sensitive sample data. Files stay in this browser tab. UTF-8
        with a header, up to 256 KiB, 500 rows and 20 columns.
      </p>
      <input
        aria-label="Choose a CSV"
        type="file"
        accept=".csv,text/csv"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void load(f);
          e.target.value = "";
        }}
      />
      {error && <p role="alert">{error}</p>}
      {!!data.length && (
        <>
          <p role="status">
            {result.length} rows · {result.filter((x) => x.duplicate).length}{" "}
            exact copies · {result.filter((x) => x.blank).length} with blanks ·{" "}
            {result.filter((x) => x.warn).length} with fragile IDs
          </p>
          <div
            tabIndex={0}
            className="scrollTable"
            aria-label="CSV preview"
            role="region"
          >
            <table>
              <thead>
                <tr>
                  <th>Review</th>
                  {data[0].map((s, i) => (
                    <th key={i}>{s || "Untitled"}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.slice(current * 8, current * 8 + 8).map((x) => (
                  <tr key={x.i}>
                    <td>
                      {x.duplicate ? (
                        <button className="warn" onClick={() => remove([x.i])}>
                          <Trash2 size={14} />
                          Remove copy
                        </button>
                      ) : (
                        [x.blank ? "Blank" : "", x.warn ? "ID" : ""]
                          .filter(Boolean)
                          .join(" · ") || "OK"
                      )}
                    </td>
                    {x.r.map((s, j) => (
                      <td key={j}>{s}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="options">
            <button disabled={!current} onClick={() => go(current - 1)}>
              Previous
            </button>{" "}
            {current + 1} / {limit + 1}{" "}
            <button disabled={current >= limit} onClick={() => go(current + 1)}>
              Next rows
            </button>
          </div>
          <div className="options">
            <button
              disabled={!result.some((x) => x.duplicate)}
              onClick={() =>
                remove(result.filter((x) => x.duplicate).map((x) => x.i))
              }
            >
              Remove all copies
            </button>
            <button
              disabled={!past.length}
              onClick={() => {
                save(past[0]);
                history(past.slice(1));
              }}
            >
              <RotateCcw size={15} />
              Undo edit
            </button>
            <button onClick={download}>
              <Download size={15} />
              Export CSV
            </button>
            <button onClick={clear}>Clear data</button>
          </div>
          <small>
            Review flags before exporting. Long numeric identifiers, leading
            zeros and formula-like fields receive an apostrophe in the export.
            The last ten edits can be undone.
          </small>
        </>
      )}
    </details>
  );
}
