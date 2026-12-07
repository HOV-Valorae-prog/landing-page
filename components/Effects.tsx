"use client";
import { useEffect } from "react";

// Page-wide motion: scroll reveals, scroll progress, nav state, hero parallax, card tilt.
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in");
        io.unobserve(e.target);
        e.target.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          if (reduce) { el.textContent = String(end); return; }
          const t0 = performance.now();
          const tick = (t: number) => {
            const k = Math.min(1, (t - t0) / 1400);
            el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - innerHeight;
        root.style.setProperty("--scroll", String(max > 0 ? scrollY / max : 0));
        root.style.setProperty("--sy", String(scrollY));
        root.classList.toggle("scrolled", scrollY > 30);
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const hero = document.querySelector<HTMLElement>(".hero");
    const onMove = (e: PointerEvent) => {
      if (!hero || reduce) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    hero?.addEventListener("pointermove", onMove);

    const tilts = Array.from(document.querySelectorAll<HTMLElement>(".tilt"));
    const tiltMove = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
      el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
      el.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const tiltLeave = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg");
    };
    tilts.forEach((t) => { t.addEventListener("pointermove", tiltMove); t.addEventListener("pointerleave", tiltLeave); });

    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      hero?.removeEventListener("pointermove", onMove);
      tilts.forEach((t) => { t.removeEventListener("pointermove", tiltMove); t.removeEventListener("pointerleave", tiltLeave); });
    };
  }, []);
  return <div className="progress" aria-hidden />;
}
