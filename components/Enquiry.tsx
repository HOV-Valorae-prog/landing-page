"use client";
import { useEffect, useState } from "react";
import { AUDIENCES, type Audience } from "@/lib/site";

// Extra questions for each audience. Answers are added to the top of the message.
const EXTRA: Record<Audience, { key: string; label: string; type?: string }[]> = {
  bride: [{ key: "Budget", label: "Your budget" }, { key: "Wedding date", label: "Wedding date", type: "month" }],
  boutique: [{ key: "Location", label: "Boutique location" }, { key: "Price range", label: "Price range" }],
  investor: [],
  other: [],
};
const MESSAGE: Record<Audience, string> = {
  bride: "What are you looking for?",
  boutique: "Tell us about your boutique",
  investor: "What would you like to know?",
  other: "How can we help?",
};

export default function Enquiry({ api }: { api: string }) {
  const [topic, setTopic] = useState<Audience | "">("");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [reply, setReply] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");

  // Buttons elsewhere on the page link to #contact-bride, #contact-boutique, etc.
  useEffect(() => {
    const pick = () => {
      const m = location.hash.match(/^#contact-(\w+)$/);
      const a = m && AUDIENCES.find((x) => x.id === m[1]);
      if (!a) return;
      setTopic(a.id);
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    pick();
    addEventListener("hashchange", pick);
    return () => removeEventListener("hashchange", pick);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!topic) { setErr("Please choose who you are."); return; }
    const fields = EXTRA[topic].map((f) => extra[f.key]?.trim() && `${f.key}: ${extra[f.key].trim()}`).filter(Boolean).join(" · ");
    const text = [fields, message.trim()].filter(Boolean).join("\n\n");
    if (!text) { setErr("Please write a short message."); return; }
    setState("busy");
    try {
      const label = AUDIENCES.find((a) => a.id === topic)!.label;
      const r = await fetch(api, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "landing", topic: label, name, org: topic === "investor" ? org : "", reply, message: text, website }),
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
        <legend>Choose one</legend>
        {AUDIENCES.map((a) => (
          <button type="button" key={a.id} className={topic === a.id ? "on" : ""} aria-pressed={topic === a.id} onClick={() => setTopic(a.id)}>{a.label}</button>
        ))}
      </fieldset>
      <div className="row2">
        <label className="fl"><input required value={name} onChange={(e) => setName(e.target.value)} placeholder=" " autoComplete="name" /><span>Full name</span></label>
        <label className="fl"><input required value={reply} onChange={(e) => setReply(e.target.value)} placeholder=" " autoComplete="email" /><span>Email or WhatsApp</span></label>
      </div>
      {topic === "investor" && (
        <label className="fl"><input value={org} onChange={(e) => setOrg(e.target.value)} placeholder=" " autoComplete="organization" /><span>Your firm</span></label>
      )}
      {topic && EXTRA[topic].length > 0 && (
        <div className="row2">
          {EXTRA[topic].map((f) => (
            <label className="fl" key={f.key}>
              <input type={f.type || "text"} value={extra[f.key] ?? ""} onChange={(e) => setExtra({ ...extra, [f.key]: e.target.value })} placeholder=" " className={f.type ? "has-type" : ""} />
              <span>{f.label}</span>
            </label>
          ))}
        </div>
      )}
      <label className="fl"><textarea rows={4} maxLength={1800} value={message} onChange={(e) => setMessage(e.target.value)} placeholder=" " /><span>{topic ? MESSAGE[topic] : "Your message"}</span></label>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
      {err && <div className="form-err" role="alert">{err}</div>}
      <button className="btn btn-dark" disabled={state === "busy"}>{state === "busy" ? "Sending…" : <>Send to Valorae <span aria-hidden>→</span></>}</button>
    </form>
  );
}
