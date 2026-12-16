"use client";
import { useState } from "react";

const LINKS = [["For brides", "#brides"], ["For boutiques", "#boutiques"], ["Investors", "#investors"], ["About", "#about"]];

export default function Nav({ brand, calcUrl }: { brand: string; calcUrl: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`nav ${open ? "open" : ""}`}>
      <a href="#top" className="logo" onClick={() => setOpen(false)}>{brand}</a>
      <nav aria-label="Main">
        {LINKS.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a className="btn btn-gold sm" href={calcUrl} onClick={() => setOpen(false)}>Find my style</a>
      </nav>
      <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
    </header>
  );
}
