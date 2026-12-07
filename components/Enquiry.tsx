"use client";
import { useState } from "react";

const TOPICS = ["Investor", "Government / institution", "Incubator / accelerator", "Boutique or designer", "Artisan", "Bride", "Feedback", "Other"];

export default function Enquiry({ api }: { api: string }) {
  const [topic, setTopic] = useState("");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [reply, setReply] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!topic) { setErr("Please choose who you are."); return; }
    if (!message.trim()) { setErr("Please write a short message."); return; }
    setState("busy");
    try {
      const r = await fetch(api, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "landing", topic, name, org, reply, message, website }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "");
      setState("done");
    } catch (e) {
      setErr((e instanceof Error && e.message && e.message !== "Failed to fetch") ? e.message : "Couldn't send right now. Please try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="form-card done" role="status">
        <div className="tick" aria-hidden>✓</div>
        <h3>Thank you{name ? `, ${name.split(" ")[0]}` : ""}.</h3>
        <p>Your message has reached the Valorae team. We&apos;ll be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <fieldset className="topics">
        <legend>I am a / an</legend>
        {TOPICS.map((t) => (
          <button type="button" key={t} className={topic === t ? "on" : ""} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </fieldset>
      <div className="row2">
        <label className="fl"><input required value={name} onChange={(e) => setName(e.target.value)} placeholder=" " autoComplete="name" /><span>Full name</span></label>
        <label className="fl"><input value={org} onChange={(e) => setOrg(e.target.value)} placeholder=" " autoComplete="organization" /><span>Organisation (optional)</span></label>
      </div>
      <label className="fl"><input required value={reply} onChange={(e) => setReply(e.target.value)} placeholder=" " autoComplete="email" /><span>Email or phone</span></label>
      <label className="fl"><textarea rows={4} maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder=" " /><span>How would you like to work with us — or your feedback</span></label>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
      {err && <div className="form-err" role="alert">{err}</div>}
      <button className="btn btn-dark" disabled={state === "busy"}>{state === "busy" ? "Sending…" : <>Send to Valorae <span aria-hidden>→</span></>}</button>
    </form>
  );
}
