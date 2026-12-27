"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "../Logo";
import { installHighlights } from "./highlights";
import LiveClock from "../LiveClock";


const items = [
  ["Home", "#home", "M2 11 12 2l10 9M5 9v13h5v-8h4v8h5V9"],
  [
    "Tools",
    "/tools",
    "M14 7a5 5 0 0 0-6-5l3 3-3 3-3-3a5 5 0 0 0 6 6l9 10 2-2-10-9M9 14l-7 6 2 2 7-7M15 9l5-6 2 2-6 5",
  ],
  ["Local AI Lab", "/lab", "M9 2h6M10 2v7L3 20q0 2 2 2h14q2 0 2-2L14 9V2M7 14h10"],
  [
    "Workflows",
    "/workflows",
    "M1 7l11-5 11 5-11 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  ],
  [
    "Compare",
    "/compare",
    "M12 3v18M2 6h20M7 21h10M5 6l-4 10q4 4 8 0ZM19 6l-4 10q4 4 8 0Z",
  ],
  ["Free tools", "/free", "M3 21 17 7M6 18C1 7 13 4 22 2c-1 11-4 21-16 16Z"],
  [
    "Use cases",
    "/best-ai-for",
    "M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10",
  ],
  [
    "Prompts",
    "/prompts",
    "M5 18 2 22l7-2c8 2 13-3 13-9C22 0 2 0 2 11q0 4 3 7Z",
  ],
  [
    "Glossary",
    "/glossary",
    "M12 5Q7 2 2 4v16q5-2 10 1 5-3 10-1V4q-5-2-10 1V21",
  ],
  [
    "Calculator",
    "/calculator",
    "M4 2h16v20H4ZM7 7h10M8 12h.2m4 0h.2m4 0h.2M8 17h.2m4 0h.2m4 0h.2",
  ],
];

export default function Navigation({ section }: { section?: string }) {
  useEffect(installHighlights, []);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (section !== "/lab") return;
    const check = () => setScrolled(window.scrollY > 6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [section]);
  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 701px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.querySelector<HTMLElement>("#orbit-links a")?.focus({preventScroll:true});
    return () => desktop.removeEventListener("change", close);
  }, [open]);
  return (
    <div
      className={section ? "orbit-nav interior-nav" : "orbit-nav"} data-section={section} data-scrolled={scrolled}
      onBlur={(e) => {
        if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          document.getElementById("orbit-menu")?.focus();
        }
      }}
    >
      <header>
        <button
          id="orbit-menu"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="orbit-links"
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24">
            <path
              d={open ? "M4 4l16 16M4 20 20 4" : "M2 5h20M2 12h20M2 19h20"}
            />
          </svg>
        </button>
        <Link
          href={section ? "/" : "#home"}
          className="orbit-brand"
          onClick={() => setOpen(false)}
        >
          <Logo size={38} />
          HOWTOUSEMY<b>AI</b>
          <em>V3</em>
        </Link>

        {section ? (
          <button type="button" className="quick-find" aria-label="Search the site"
            onClick={() => window.dispatchEvent(new Event("open-cmdk"))}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
            </svg>
            Search <kbd>⌘ K</kbd>
          </button>
        ) : null}
        <LiveClock compact />
      </header>
      {open && (
        <button
          className="orbit-shade"
          aria-label="Close navigation"
          tabIndex={-1}
          onClick={() => setOpen(false)}
        />
      )}
      <nav
        className="orbit-rail"
        id="orbit-links"
        data-open={open}
        aria-label="Main"

      >
        {items.map(([title, href, path]) => (
          <Link
            key={href}
            href={section && href === "#home" ? "/" : href}
            aria-current={href === (section ?? "#home") ? "page" : undefined}
            aria-label={title}
            onClick={() => setOpen(false)}
            prefetch={false}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d={path} />
            </svg>
            <span>{title}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
