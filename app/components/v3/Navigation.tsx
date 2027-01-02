"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo, { SITE_VERSION } from "../Logo";
import { installHighlights } from "./highlights";
import LiveClock from "../LiveClock";
import {items} from "./destinations";

export default function Navigation({ section }: { section?: string }) {
  useEffect(installHighlights, []);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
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
          <em>{SITE_VERSION}</em>
        </Link>

        <nav className="primary-links" aria-label="Shortcuts">
          {[["Tools", "/tools"], ["Workflows", "/workflows"], ["Local AI Lab", "/lab"]].map(([text, href]) => (
            <Link key={href} href={href} aria-current={section === href ? "page" : undefined}
              onClick={() => setOpen(false)}>{text}</Link>
          ))}
        </nav>
        <button type="button" className="quick-find" aria-label="Search the site"
            onClick={() => {setOpen(false); window.dispatchEvent(new Event("open-cmdk"));}}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
            </svg>
            Search <kbd>⌘ K</kbd>
          </button>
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
        <LiveClock compact />
      </nav>
    </div>
  );
}
