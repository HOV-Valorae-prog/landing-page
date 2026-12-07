"use client";
import { useState } from "react";

export default function Feedback({ api }: { api: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!rating && !message.trim()) { setErr("Tap a heart or write a few words."); return; }
    setState("busy");
    try {
      const r = await fetch(api, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "landing", rating: rating || null, message, name, reply, website }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Couldn't send right now — please try again.");
      setState("done");
    } catch (e) {
      setErr(e instanceof Error && e.message !== "Failed to fetch" ? e.message : "Couldn't send right now — please try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="fb-card fb-done" role="status">
        <div className="fb-heart">♥</div>
        <h3>Thank you{name ? `, ${name.split(" ")[0]}` : ""}.</h3>
        <p>Your words reach our team directly — and they shape what we create next.</p>
      </div>
    );
  }

  const shown = hover || rating;
  return (
    <form className="fb-card" onSubmit={submit}>
      <div className="fb-hearts" role="radiogroup" aria-label="Your rating" onPointerLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} out of 5`}
            className={n <= shown ? "on" : ""} onPointerEnter={() => setHover(n)} onClick={() => setRating(n)}>♥</button>
        ))}
        <span className="fb-label">{["", "Not for me", "Could be better", "Good", "Loved it", "Absolutely adore it"][shown]}</span>
      </div>
      <label className="fl">
        <textarea rows={4} maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder=" " />
        <span>Your thoughts, ideas or wishes</span>
      </label>
      <div className="fb-row">
        <label className="fl"><input value={name} onChange={(e) => setName(e.target.value)} placeholder=" " autoComplete="name" /><span>Name (optional)</span></label>
        <label className="fl"><input value={reply} onChange={(e) => setReply(e.target.value)} placeholder=" " /><span>Email or WhatsApp (optional)</span></label>
      </div>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
      {err && <div className="fb-err" role="alert">{err}</div>}
      <button className="btn btn-rose" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send to our team"}</button>
    </form>
  );
}
