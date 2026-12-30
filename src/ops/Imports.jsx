import React, { useState } from "react";
import Papa from "papaparse";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

export const money = (n) => "₹" + n.toLocaleString("en-IN");
export async function readPolicy(file) {
  if (file.size > 5e6) throw Error("Maximum upload size is 5 MB");
  if (!file.name.toLowerCase().endsWith(".pdf")) return [await file.text()];
  const pdf = await import("pdfjs-dist");
  pdf.GlobalWorkerOptions.workerSrc = worker;
  const doc = await pdf.getDocument({
    data: await file.arrayBuffer(),
    isEvalSupported: false,
  }).promise;
  try {
    if (doc.numPages > 40) throw Error("Select up to 40 pages");
    const pages = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      pages.push(
        (await page.getTextContent()).items.map((x) => x.str).join(" "),
      );
    }
    if (!pages.join("").trim())
      throw Error("No text detected. Use a searchable PDF.");
    return pages;
  } finally {
    await doc.destroy();
  }
}
const aliases = {
  destination: ["destination", "dest", "city", "destinationcity"],
  nights: ["nights", "stay", "hotel_nights"],
  nightly: ["nightly", "rate", "hotel_rate"],
  fare: ["fare", "flight_cost", "transport"],
  decision: ["decision", "actual", "outcome"],
};
const keys = Object.keys(aliases);

export function Imports({ call, run }) {
  const [rows, setRows] = useState([]),
    [mapping, setMapping] = useState({}),
    [report, setReport] = useState(null);
  const headers = Object.keys(rows[0] || {});
  function parse(text) {
    const result = Papa.parse(text, { header: true, skipEmptyLines: "greedy" });
    if (result.errors.length || !result.data.length || result.data.length > 500)
      throw Error("Check CSV headers, column count and row limit.");
    setRows(result.data);
    setReport(null);
    setMapping(
      Object.fromEntries(
        keys.map((k) => [
          k,
          result.meta.fields.find((h) =>
            aliases[k].includes(h.toLowerCase().trim()),
          ) || "",
        ]),
      ),
    );
  }
  function evaluate() {
    const selected = Object.values(mapping).filter(Boolean);
    if (
      keys.slice(0, 4).some((k) => !mapping[k]) ||
      new Set(selected).size !== selected.length
    )
      throw Error("Map each required field to a different column.");
    return call("replay", {
      rows: rows.map((row) =>
        Object.fromEntries(keys.map((k) => [k, row[mapping[k]]])),
      ),
    }).then(setReport);
  }
  return (
    <section>
      <h2>Shadow evaluation</h2>
      <p>
        Replay up to 500 historical trips against current rules. No approvals or
        bookings change. Map whole rupees and optional clear / review labels.
      </p>
      <div className="line">
        <input
          aria-label="Historical CSV"
          type="file"
          accept=".csv"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file)
              run(async () => {
                if (file.size > 1e6) throw Error("Use a CSV under 1 MB");
                parse(await file.text());
              });
          }}
        />
        <button
          onClick={() =>
            run(async () => parse(await (await fetch("/pilot.csv")).text()))
          }
        >
          Load sample
        </button>
        <a href="/pilot.csv" download>
          Download CSV
        </a>
      </div>
      {!!rows.length && (
        <>
          <h3>{rows.length} rows · confirm mapping</h3>
          <div className="line">
            {keys.map((k) => (
              <label key={k}>
                {k}
                <select
                  value={mapping[k]}
                  onChange={(e) => {
                    setMapping({ ...mapping, [k]: e.target.value });
                    setReport(null);
                  }}
                >
                  <option value="">Choose…</option>
                  {headers.map((h) => (
                    <option key={h}>{h}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="line">
            <button
              onClick={() =>
                run(async () => {
                  setMapping(await call("map", { headers }));
                  setReport(null);
                })
              }
            >
              Suggest via Groq · sends headers
            </button>
            <button className="primary" onClick={() => run(evaluate)}>
              Run evaluation
            </button>
          </div>
        </>
      )}
      {report && (
        <>
          <h3>
            Policy v{report.version} · {report.valid} valid · {report.review}{" "}
            flagged
          </h3>
          <p>
            {report.matches}/{report.compared} comparable decisions agree ·{" "}
            {money(report.excess)} above nightly caps. This is potential
            reduction, not realized savings.
          </p>
          <a
            download="evaluation.json"
            href={
              "data:application/json;charset=utf-8," +
              encodeURIComponent(JSON.stringify(report, null, 2))
            }
          >
            Download report
          </a>
          <div className="results">
            {report.results.map((x) => (
              <article key={x.row}>
                #{x.row} {x.destination} ·{" "}
                {x.error ||
                  [
                    money(x.total),
                    x.decision,
                    ...x.flags,
                    x.match === false ? "Disagreement" : "",
                  ]
                    .filter(Boolean)
                    .join(" · ")}
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
