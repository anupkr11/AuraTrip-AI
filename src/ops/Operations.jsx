import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";
import { Imports, money, readPolicy } from "./Imports";
import "./operations.css";

async function api(path = "", body) {
  const res = await fetch(API_BASE_URL + "/api/ops" + path, {
    method: body ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("travel_user_token"),
    },
    body: JSON.stringify(body),
  });
  const data = await res
    .json()
    .catch(() => ({ error: "Check the operations API and request size." }));
  if (!res.ok) throw Error(data.error || "Workspace unavailable");
  return data;
}
function form(action) {
  return (e) => {
    e.preventDefault();
    action(Object.fromEntries(new FormData(e.currentTarget)));
  };
}

export default function Operations({ user }) {
  const [list, setList] = useState([]),
    [office, setOffice] = useState(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function run(fn) {
    setError("");
    setBusy(true);
    try {
      await fn();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    run(async () => {
      const all = await api();
      setList(all);
      if (all.length) setOffice(await api("/" + all[0]._id));
    });
  }, []);
  function open(id) {
    run(async () => setOffice(await api("/" + id)));
  }
  function create(body) {
    run(async () => {
      const next = await api("/", body);
      setList([...list, next]);
      setOffice(next);
    });
  }
  function call(path, body) {
    return api("/" + office._id + "/" + path, body);
  }
  function save(path, body) {
    run(async () => setOffice(await call(path, body)));
  }
  return (
    <main className="ops">
      <small>Business travel</small>
      <h1>Travel operations</h1>
      <p>
        Review trips in INR. This pilot does not book travel or send
        notifications.
      </p>
      {error && <div role="alert">{error}</div>}
      <fieldset disabled={busy}>
        {!list.length && !busy && (
          <div className="welcome">
            <h2>Create your first workspace</h2>
            <p>
              Start with your organization name. You can add teammates, set
              spending limits and test a sample CSV inside.
            </p>
          </div>
        )}
        <div className="line">
          {!!list.length && (
            <>
              <select
                aria-label="Workspace"
                value={office?._id || ""}
                onChange={(e) => open(e.target.value)}
              >
                {list.map((x) => (
                  <option key={x._id} value={x._id}>
                    {x.name}
                  </option>
                ))}
              </select>
              <button onClick={() => open(office?._id || list[0]._id)}>
                Refresh
              </button>
            </>
          )}
          <form className="line" onSubmit={form(create)}>
            <input
              name="name"
              required
              placeholder="New organization"
              aria-label="Organization name"
            />
            <button className="primary">Create workspace</button>
          </form>
        </div>
        {busy && <p role="status">Working…</p>}
        {office && (
          <Workspace key={office._id} {...{ office, save, call, run, user }} />
        )}
      </fieldset>
    </main>
  );
}
function Workspace({ office: o, save, call, run, user }) {
  const [tab, setTab] = useState("Requests");
  const role =
    o.members.find((m) => m.name === user.username)?.role || "employee";
  const staff = role !== "employee",
    admin = role === "admin",
    live = o.mode !== "shadow";
  const pending = o.trips.filter((t) => t.status === "pending");
  const approved = o.trips.filter((t) => t.status === "approved");
  return (
    <>
      <div className="line">
        <h2>{o.name}</h2>
        <small>
          {role} / {o.mode} / policy v{o.rules.version}
        </small>
      </div>
      <div className="stats">
        {[
          ["Pending", pending.length],
          ["Approved", approved.length],
          ["Approved spend", money(approved.reduce((a, t) => a + t.total, 0))],
          ["Hotel cap", money(o.rules.nightly)],
        ].map(([label, n]) => (
          <article key={label}>
            {label}
            <strong>{n}</strong>
          </article>
        ))}
      </div>
      <nav className="line">
        {[
          "Requests",
          "Policy",
          ...(staff ? ["Shadow pilot", "Activity"] : []),
        ].map((x) => (
          <button key={x} aria-pressed={tab === x} onClick={() => setTab(x)}>
            {x}
          </button>
        ))}
      </nav>
      {tab === "Policy" && (
        <Policy key={o.rules.version} {...{ admin, o, save, call, run }} />
      )}
      {tab === "Shadow pilot" && staff && <Imports {...{ run, call }} />}
      {tab === "Activity" && staff && (
        <section>
          <h2>Recent activity</h2>
          {!o.log.length && (
            <p>Policy updates and trip decisions will appear here.</p>
          )}
          {o.log.map((l, i) => (
            <article key={i}>
              {new Date(l.at).toLocaleString()} · {l.actor} · {l.event}
            </article>
          ))}
        </section>
      )}
      {tab === "Requests" && (
        <>
          {live ? (
            <section>
              <h2>Request a trip</h2>
              <p>
                Hotel cap {money(o.rules.nightly)} per night · Review above{" "}
                {money(o.rules.threshold)} total. Exceptions need another
                reviewer.
              </p>
              <form
                className="line"
                onSubmit={form((body) => save("trips", body))}
              >
                <label>
                  Destination
                  <input name="destination" required placeholder="Pune" />
                </label>
                <label>
                  Nights
                  <input
                    type="number"
                    min="1"
                    max="90"
                    required
                    name="nights"
                    defaultValue="2"
                  />
                </label>
                <label>
                  Hotel / night
                  <input
                    type="number"
                    min="1"
                    required
                    name="nightly"
                    defaultValue="2800"
                  />
                </label>
                <label>
                  Transport
                  <input
                    type="number"
                    min="0"
                    required
                    name="fare"
                    defaultValue="12000"
                  />
                </label>
                <button className="primary">Submit request</button>
              </form>
            </section>
          ) : (
            <p>Shadow mode · Requests and decisions are paused.</p>
          )}
          {staff && live && !!approved.length && (
            <section>
              <h2>Simulate an overnight delay</h2>
              <p>
                Reopens every approved trip in the selected city. Adds one night
                at a capped rate and preserves the original estimate.
              </p>
              <form
                className="line"
                onSubmit={form((body) => {
                  if (
                    window.confirm(
                      "Reopen all approved trips in " +
                        body.destination +
                        " for review?",
                    )
                  )
                    save("disruption", body);
                })}
              >
                <select name="destination" aria-label="Affected city">
                  {[...new Set(approved.map((t) => t.destination))].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
                <button>Simulate delay</button>
              </form>
            </section>
          )}
          <section>
            <h2>{staff ? "Review queue" : "My trips"}</h2>
            {!o.trips.length && (
              <p>
                No requests yet. Submit a trip or try the sample under Shadow
                pilot if you have reviewer access.
              </p>
            )}
            {o.trips.map((t) => (
              <article key={t.id}>
                <small className={t.status}>
                  {t.status} · policy v{t.version}
                </small>
                <h3>
                  {t.destination} · {money(t.total)}
                </h3>
                {t.traveler} · {t.nights} nights × {money(t.nightly)} +{" "}
                {money(t.fare)} transport
                <p>
                  {t.flags.join(" / ") || "Within limits"}{" "}
                  {t.excess > 0 && " · " + money(t.excess) + " over hotel cap"}
                </p>
                {t.incident && (
                  <details open>
                    <summary>{t.incident}</summary>
                    {t.history.map((h, i) => (
                      <p key={i}>
                        Previous estimate {money(h.total)} · {h.nights} nights ·{" "}
                        {h.reviewer || "Automatic approval"} {h.reason}
                      </p>
                    ))}
                  </details>
                )}
                {t.reviewer && (
                  <p>
                    {t.reviewer} · {t.reason}
                  </p>
                )}
                {live &&
                  staff &&
                  t.status === "pending" &&
                  (t.traveler === user.username ? (
                    <p>Waiting for another manager.</p>
                  ) : (
                    <form
                      className="line"
                      onSubmit={form((body) =>
                        save("decision", { id: t.id, ...body }),
                      )}
                    >
                      <select aria-label="Decision" name="status">
                        <option value="approved">Approve</option>
                        <option value="rejected">Reject</option>
                      </select>
                      <input
                        required
                        name="reason"
                        aria-label="Decision reason"
                        placeholder="Decision reason"
                      />
                      <button>Record decision</button>
                    </form>
                  ))}
              </article>
            ))}
          </section>
        </>
      )}
    </>
  );
}
function Policy({ admin, o, save, call, run }) {
  const [pages, setPages] = useState(o.rules.pages),
    [result, setResult] = useState(null);
  return (
    <>
      {admin && (
        <section>
          <h2>Rules & rollout</h2>
          <p>
            Confirm limits manually. Document text supports search only.
            Automated mode approves new in-policy requests. Assisted mode
            requires a second person for every decision.
          </p>
          <form
            onSubmit={form((body) =>
              save("config", { ...body, pages, version: o.rules.version }),
            )}
          >
            <div className="line">
              <label>
                Hotel cap
                <input
                  required
                  name="nightly"
                  type="number"
                  min="1"
                  defaultValue={o.rules.nightly}
                />
              </label>
              <label>
                Review above
                <input
                  required
                  name="threshold"
                  type="number"
                  min="1"
                  defaultValue={o.rules.threshold}
                />
              </label>
              <label>
                Rollout
                <select name="mode" defaultValue={o.mode}>
                  {["shadow", "assisted", "automated"].map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Policy PDF or TXT · members can read extracted text
              <input
                type="file"
                accept=".pdf,.txt"
                onChange={(e) => {
                  const f = e.target.files[0];
                  if (f) run(async () => setPages(await readPolicy(f)));
                }}
              />
            </label>
            <details>
              <summary>
                {pages.length} {pages.length === 1 ? "page" : "pages"} · review
                before publishing
              </summary>
              {pages.map((p, i) => (
                <p key={i}>
                  {i + 1}. {p}
                </p>
              ))}
            </details>
            <div className="line">
              <button type="button" onClick={() => setPages([])}>
                Clear document
              </button>
              <button className="primary">Publish policy</button>
            </div>
          </form>
        </section>
      )}
      <section>
        <h2>Search published policy</h2>
        <p>
          Hotel {money(o.rules.nightly)} / night · Review above{" "}
          {money(o.rules.threshold)} · {o.rules.pages.length} pages
        </p>
        <form
          className="line"
          onSubmit={form((body) =>
            run(async () => setResult(await call("search", body))),
          )}
        >
          <input
            required
            name="question"
            aria-label="Search question"
            placeholder="Hotel allowance"
          />
          <label>
            <input type="checkbox" name="ai" /> Send question & excerpts to Groq
          </label>
          <button>Search</button>
        </form>
        {result && (
          <>
            <p>
              {result.answer ||
                (!result.sources.length ? "No matching excerpts." : "")}
            </p>
            {result.sources.map((s, i) => (
              <article key={i}>
                Page {s.page} · {s.text}
              </article>
            ))}
          </>
        )}
      </section>
      {admin && (
        <section>
          <h2>Workspace access</h2>
          <p>
            Use an existing AuraTrip username. Managers can review all trips and
            simulate delays.
          </p>
          <form
            className="line"
            onSubmit={form((body) => save("member", body))}
          >
            <input
              required
              name="username"
              aria-label="Registered username"
              placeholder="Registered username"
            />
            <select aria-label="Workspace role" name="access">
              <option>employee</option>
              <option>manager</option>
            </select>
            <button>Set role</button>
          </form>
          {o.members.map((m) => (
            <article key={m.uid}>
              {m.name} · {m.role}
            </article>
          ))}
        </section>
      )}
    </>
  );
}
