"use client";
import { useEffect, useState } from "react";

export default function WordCycle({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="cycle" aria-live="off">
      {words.map((w, n) => <span key={w} className={n === i ? "on" : ""} aria-hidden={n !== i}>{w}</span>)}
    </span>
  );
}
