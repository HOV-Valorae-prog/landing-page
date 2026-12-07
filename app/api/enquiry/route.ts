// Receives the website's contact form. Saves straight into the same database
// the admin reads (feedback table) when DATABASE_URL is set; otherwise passes
// the message on to the Bridal Profile app's feedback API (server-to-server).
import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { neon } from "@neondatabase/serverless";
import { CALC_URL } from "@/lib/site";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (b.website) return NextResponse.json({ ok: true }); // bot honeypot
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "anon";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages. Please try again a little later." }, { status: 429 });

  const topic = clip(b.topic, 60);
  const name = clip(b.name, 80);
  const org = clip(b.org, 120);
  const reply = clip(b.reply, 120);
  const message = clip(b.message, 2000);
  if (!message) return NextResponse.json({ error: "Please write a short message." }, { status: 400 });
  if (!name || !reply) return NextResponse.json({ error: "Please add your name and how we can reach you." }, { status: 400 });

  try {
    if (process.env.DATABASE_URL) {
      const sql = neon(process.env.DATABASE_URL);
      await sql`CREATE TABLE IF NOT EXISTS feedback (id TEXT PRIMARY KEY, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), data JSONB NOT NULL)`;
      const f = {
        id: "FB-" + randomBytes(5).toString("hex").toUpperCase(),
        createdAt: new Date().toISOString(),
        kind: "landing", rating: null, message, name, reply, orderId: null,
        ...(topic ? { topic } : {}), ...(org ? { org } : {}),
      };
      await sql`INSERT INTO feedback (id, created_at, data) VALUES (${f.id}, ${f.createdAt}, ${JSON.stringify(f)})`;
    } else {
      // Fold topic & organisation into the text so nothing is lost on older admin versions.
      const prefix = [topic && `[${topic}]`, org && `Organisation: ${org}`].filter(Boolean).join(" · ");
      const r = await fetch(`${CALC_URL}/api/feedback`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "landing", topic, org, name, reply, message: prefix ? `${prefix}\n${message}` : message }),
      });
      if (!r.ok) throw new Error(`forward failed ${r.status}`);
    }
  } catch (e) {
    console.error("enquiry", e);
    return NextResponse.json({ error: "Couldn't send right now. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
