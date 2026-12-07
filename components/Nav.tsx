"use client";
import { useState } from "react";

const LINKS = [["About", "#about"], ["Ecosystem", "#ecosystem"], ["Impact", "#impact"], ["Model", "#model"], ["Team", "#team"]];

export default function Nav({ brand }: { brand: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`nav ${open ? "open" : ""}`}>
      <a href="#top" className="logo" onClick={() => setOpen(false)}>{brand}</a>
      <nav aria-label="Main">
        {LINKS.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a className="btn btn-gold sm" href="#contact" onClick={() => setOpen(false)}>Partner with us</a>
      </nav>
      <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
    </header>
  );
}
