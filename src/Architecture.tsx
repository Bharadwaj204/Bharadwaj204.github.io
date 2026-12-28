import { useState } from "react";
import { ArrowRight } from "lucide-react";
const flows: Record<string, string[][]> = {
  banking: [
    [
      "Generate",
      "Create 800 fictional accounts with a fixed seed. Split off 240 test accounts before choosing a threshold.",
    ],
    [
      "Fit",
      "Use seven standardized inputs for logistic regression. Compare the result against a constant prediction and nearest neighbors.",
    ],
    [
      "Decide",
      "Use the training set to compare the costs of missed defaults and false alarms.",
    ],
    [
      "Evaluate",
      "On the held-out set, multiply false alarms by ₹50 and missed defaults by ₹400. Compare the sum against the 0.50 threshold.",
    ],
  ],
  commerce: [
    [
      "Generate",
      "Create fictional customers and products, then orders, order items and payments.",
    ],
    [
      "Validate",
      "Use primary keys to prevent duplicate IDs and foreign keys to reject orphan records. Check positive quantities before reporting.",
    ],
    [
      "Aggregate",
      "Sum each order once. Joining an order to two line items before summing its total would count that order twice.",
    ],
    [
      "Report",
      "Read the grouped results into Streamlit. Inspect an individual order when a total looks wrong.",
    ],
  ],
  vision: [
    [
      "Upload",
      "The upload path reads an RGB image. Each pixel has the right number of channels even when their order is wrong.",
    ],
    [
      "Align",
      "Match the BGR channel order used by OpenCV during training. Keep the input and network fixed for the comparison.",
    ],
    [
      "Classify",
      "The convolutional network produces class scores. The predicted label comes from the largest score.",
    ],
    [
      "Retest",
      "Compare the predicted label on the same synthetic sign. This example isolates one defect without estimating dataset accuracy.",
    ],
  ],
  maps: [
    [
      "Parse",
      "Turn coordinate pairs into typed features and reject invalid symbol widths.",
    ],
    ["Detect", "Compare visual footprints to find overlapping symbols."],
    [
      "Displace",
      "Keep the highway fixed. Translate a lower-priority neighbor and check for remaining overlap.",
    ],
    [
      "Inspect",
      "Compare coordinates and the number of conflicts before and after displacement. The lab replays a recorded service result.",
    ],
  ],
  rowlens: [
    [
      "Import",
      "Read the CSV in the browser. Preserve text identifiers such as 0012 when reviewing column types.",
    ],
    [
      "Inspect",
      "Flag possible duplicates and formatting changes for human review.",
    ],
    [
      "Correct",
      "Make a reversible change and compare the result with the original value.",
    ],
    [
      "Export",
      "Prefix formula-like text with an apostrophe before downloading a spreadsheet-compatible CSV.",
    ],
  ],
  events: [
    ["Reserve", "A user requests a seat for an event."],
    ["Save", "The Express service records a booking in PostgreSQL."],
    [
      "Reload",
      "Check the saved booking and available seats after reloading the view.",
    ],
    [
      "Cancel",
      "Cancel the test booking and reload again. This single-user test leaves concurrent reservations untested.",
    ],
  ],
};
const checks: Record<string, string> = {
  banking:
    "Select the 0.50 threshold, then 0.15 with the default costs. Check for ₹11,800 and ₹6,050 respectively.",
  vision:
    "Switch from original RGB to corrected BGR. Confirm the same sign changes from Keep left to No entry.",
  commerce:
    "Advance from Generate to Report. Check that two order lines contribute 50 units in total. Run the companion pipeline below to check batch replay.",
  maps: "Select After. Confirm there are zero overlaps, then inspect the highway coordinates against Before.",
  rowlens:
    "Remove the duplicate, keep the ID as text and undo both actions. The two warnings should return.",
  events:
    "Reserve one seat and reload. Cancel and reload again. The count should move from 30 to 29 and back to 30.",
};
export function Architecture({ id }: { id: string }) {
  const [index, select] = useState(0);
  const steps = flows[id];
  return (
    <section className="architecture">
      <h2>How it works</h2>
      <div className="stages">
        {steps.map(([key], i) => (
          <div key={key}>
            <button aria-pressed={i === index} onClick={() => select(i)}>
              {key}
            </button>
            {i < steps.length - 1 && <ArrowRight size={15} />}
          </div>
        ))}
      </div>
      <p aria-live="polite">
        <strong>{steps[index][0]} · </strong>
        {steps[index][1]}
      </p>
      <details>
        <summary>Reproduce the check</summary>
        <p>{checks[id]}</p>
        <a className="link" href={"/lab/" + id + "/"}>
          Open the lab <ArrowRight size={14} />
        </a>
      </details>
    </section>
  );
}
