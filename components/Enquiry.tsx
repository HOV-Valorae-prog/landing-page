"use client";
import { useEffect, useRef, useState } from "react";

export type Topic = "Bride" | "Boutique" | "Investor" | "Other";
const TOPICS: [Topic, string][] = [
  ["Bride", "I'm a bride"],
  ["Boutique", "I own a boutique"],
  ["Investor", "I'm an investor"],
  ["Other", "Something else"],
];
const BUDGETS = ["Under PKR 200k", "PKR 200k–500k", "PKR 500k–1M", "PKR 1M–2M", "Above PKR 2M"];
const PRICE_RANGES = ["Under PKR 200k", "PKR 200k–500k", "PKR 500k–1M", "PKR 1M+", "Mixed range"];

/**
 * Contact form. Any link on the page with data-topic="Bride|Boutique|Investor|Other"
 * (and optional data-msg) opens it with that option already selected.
 */
export default function Enquiry({ api, replyTime }: { api: string; replyTime: string }) {
  const [topic, setTopic] = useState<Topic | "">("");
  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [org, setOrg] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");
  const [flash, setFlash] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const autoMsg = useRef("");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-topic]");
      if (!a) return;
      const t = a.dataset.topic as Topic;
      if (!TOPICS.some(([k]) => k === t)) return;
      setTopic(t);
      const next = a.dataset.msg || "";
      const prev = autoMsg.current;
      setMessage((m) => (!m.trim() || m === prev ? next : m));
      autoMsg.current = next;
      setFlash(true);
      setTimeout(() => setFlash(false), 1200);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!topic) { setErr("Choose one of the options above."); return; }
    const details: string[] = [];
    if (topic === "Bride") {
      if (budget) details.push(`Budget: ${budget}`);
      if (date) {
        const [y, mo] = date.split("-").map(Number);
        details.push(`Wedding date: ${new Date(y, (mo || 1) - 1, 1).toLocaleString("en-GB", { month: "long", year: "numeric" })}`);
      }
    }
    if (topic === "Boutique") {
      if (location) details.push(`Location: ${location}`);
      if (priceRange) details.push(`Price range: ${priceRange}`);
    }
    if (!message.trim() && !details.length) { setErr("Add a short message."); return; }
    setState("busy");
    try {
      const r = await fetch(api, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic, name, reply, website,
          org: topic === "Bride" ? "" : org,
          message: [details.join(" · "), message.trim()].filter(Boolean).join("\n"),
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "");
      setState("done");
    } catch (e) {
      setErr((e instanceof Error && e.message && e.message !== "Failed to fetch") ? e.message : "Couldn't send right now. Try again in a moment.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="form-card done" role="status">
        <div className="tick" aria-hidden>✓</div>
        <h3>Thank you{name ? `, ${name.split(" ")[0]}` : ""}.</h3>
        <p>Your message is with the Valorae team. We reply within {replyTime}.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className={`form-card${flash ? " flash" : ""}`} onSubmit={submit}>
      <fieldset className="topics">
        <legend>How can we help?</legend>
        {TOPICS.map(([k, label]) => (
          <button type="button" key={k} className={topic === k ? "on" : ""} aria-pressed={topic === k} onClick={() => setTopic(k)}>{label}</button>
        ))}
      </fieldset>

      <div className="row2">
        <label className="fl"><input required value={name} onChange={(e) => setName(e.target.value)} placeholder=" " autoComplete="name" /><span>Full name</span></label>
        <label className="fl"><input required value={reply} onChange={(e) => setReply(e.target.value)} placeholder=" " autoComplete="email" /><span>Email or WhatsApp</span></label>
      </div>

      {topic === "Bride" && (
        <div className="row2 extra">
          <label className="fl sel"><select value={budget} onChange={(e) => setBudget(e.target.value)}><option value="">—</option>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select><span>Outfit budget</span></label>
          <label className="fl"><input type="month" value={date} onChange={(e) => setDate(e.target.value)} placeholder=" " /><span>Wedding date</span></label>
        </div>
      )}
      {topic === "Boutique" && (
        <>
          <label className="fl extra"><input value={org} onChange={(e) => setOrg(e.target.value)} placeholder=" " autoComplete="organization" /><span>Boutique name</span></label>
          <div className="row2 extra">
            <label className="fl"><input value={location} onChange={(e) => setLocation(e.target.value)} placeholder=" " /><span>Location</span></label>
            <label className="fl sel"><select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}><option value="">—</option>{PRICE_RANGES.map((b) => <option key={b}>{b}</option>)}</select><span>Bridal price range</span></label>
          </div>
        </>
      )}
      {topic === "Investor" && (
        <label className="fl extra"><input value={org} onChange={(e) => setOrg(e.target.value)} placeholder=" " autoComplete="organization" /><span>Firm</span></label>
      )}

      <label className="fl"><textarea rows={3} maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder=" " /><span>Message</span></label>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
      {err && <div className="form-err" role="alert">{err}</div>}
      <button className="btn btn-dark" disabled={state === "busy"}>{state === "busy" ? "Sending…" : <>Send <span aria-hidden>→</span></>}</button>
      <p className="form-note">We reply within {replyTime}.</p>
    </form>
  );
}
