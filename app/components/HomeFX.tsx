"use client";

import { useEffect } from "react";

// Only mounted on the homepage. Shared highlights live in Navigation.
export default function HomeFX() {
  // dark full-bleed shell for this route only
  useEffect(() => {
    document.body.classList.add("v2-shell");
    return () => document.body.classList.remove("v2-shell");
  }, []);

  // hero parallax (crosshair + rings track cursor) — rAF-throttled, cached rect
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".v2-hero");
    if (!el) return;
    let rect = el.getBoundingClientRect();
    let raf = 0;
    let cx = 0, cy = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--px", String((cx - rect.left) / rect.width - 0.5));
      el.style.setProperty("--py", String((cy - rect.top) / rect.height - 0.5));
    };
    const move = (e: MouseEvent) => {
      cx = e.clientX; cy = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const refresh = () => { rect = el.getBoundingClientRect(); };
    el.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("resize", refresh);
    window.addEventListener("scroll", refresh, { passive: true });
    return () => {
      el.removeEventListener("mousemove", move);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("scroll", refresh);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // scroll reveal
  useEffect(() => {
    const io = new IntersectionObserver(
      (en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".v2-reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
