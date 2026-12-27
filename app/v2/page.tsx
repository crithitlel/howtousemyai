// SERVER component on purpose: everything static (sector grid, priority
// targets, workflows, comparisons, footer) renders at build time; only the
// interactive/animated pieces are client islands (HeroSearch, canvases,
// clock, HomeFX effects holder). TOOLS/WORKFLOWS data stays server-side.
import Link from "next/link";
import Logo from "../components/Logo";
import Directory from "../components/Directory";
import HeroReadout from "../components/HeroReadout";
import HeroFX from "../components/HeroFX";
import HeroCanvas from "../components/HeroCanvas";
import HeroGlobe from "../components/HeroGlobe";
import PinnedStrip from "../components/PinnedStrip";

import LiveClock from "../components/LiveClock";
import ScrollRail from "../components/ScrollRail";
import ToolCountUp from "../components/ToolCountUp";
import HeroSearch from "../components/HeroSearch";
import HomeFX from "../components/HomeFX";
import CmdkTrigger from "../components/CmdkTrigger";
import { TOOLS } from "@/lib/tools";
import { WORKFLOWS } from "@/lib/workflows";
import { COMPARE_SLUGS } from "@/lib/compareSlugs";
import { PROMPT_SLUGS } from "@/lib/prompts";
import { GLOSSARY } from "@/lib/glossary";

const SECTOR_COUNT = new Set(TOOLS.map((t) => t.category)).size;
// Real, computed stat — tools with a free or freemium tier you can start without paying.
const FREE_TO_TRY = TOOLS.filter((t) => t.pricing !== "Paid").length;

// ── ATLAS PANEL — WWF "Blue Corridors"-style section index in the hero.
// Every section of the site, one stacked row each (dot · name · count · +),
// so Prompts/Glossary/Calculator are no longer discoverable only from the
// footer. Counts are computed from data (never hardcoded) per house rule;
// entries without a clean lib-level count simply omit the number.
// Dot colors stay inside the brand contract: blues + semantic green (free)
// + semantic red (versus).
const ATLAS: { label: string; href: string; n: number | null; dot: string }[] = [
  { label: "Tools",      href: "/tools",       n: TOOLS.length,        dot: "var(--v2-blue-bright)" },
  { label: "Workflows",  href: "/workflows",   n: WORKFLOWS.length,    dot: "var(--ink-bright)" },
  { label: "Compare",    href: "/compare",     n: COMPARE_SLUGS.size,  dot: "var(--brand-red)" },
  { label: "Free Tools", href: "/free",        n: FREE_TO_TRY,         dot: "var(--status-blue)" },
  { label: "Prompts",    href: "/prompts",     n: PROMPT_SLUGS.length, dot: "var(--v2-blue)" },
  { label: "Glossary",   href: "/glossary",    n: GLOSSARY.length,     dot: "var(--ink-mid)" },
  { label: "Use Cases",  href: "/best-ai-for", n: null,                dot: "var(--v2-blue-bright)" },
  { label: "Calculator", href: "/calculator",  n: null,                dot: "var(--ink-bright)" },
];

export default function V2Page() {


  return (
    <div className="v2-root">
      {/* document-level effects (body class, parallax, reveal, spotlight) */}
      <HomeFX />

      {/* Screen overlays */}
      <div className="v2-scan" aria-hidden="true" />
      <div className="v2-noise" aria-hidden="true" />

      {/* fixed scroll-progress rail */}
      <ScrollRail />

      {/* ════ COMMAND BAR ════ */}
      <header className="v2-topbar">
        <Link href="/" className="v2-brand">
          <Logo size={22} />
          <span>HOWTOUSEMY<b>AI</b></span>
          <i className="v2-brand-sep" />
          <em className="v2-brand-ver">v2</em>
        </Link>
        <nav className="v2-nav">
          {[
            ["TOOLS", "/tools"],
            ["WORKFLOWS", "/workflows"],
            ["COMPARE", "/compare"],
            ["FREE", "/free"],
            ["USE CASES", "/best-ai-for"],
            ["PROMPTS", "/prompts"],
            ["GLOSSARY", "/glossary"],
            ["CALCULATOR", "/calculator"],
          ].map(([t, h], i) => (
            <Link key={h} href={h}><span className="v2-nav-i">0{i + 1}</span>{t}</Link>
          ))}
        </nav>
        <div className="v2-sysline">
          <CmdkTrigger />
          <LiveClock />
        </div>
      </header>

      {/* ════ MAIN VIEWPORT (HERO) ════ */}
      {/* is-search visual state now driven by CSS :has(input:focus) — no React state needed */}
      <section className="v2-hero">
        <div className="v2-hero-grid" aria-hidden="true" />
        <div className="v2-hero-glow" aria-hidden="true" />

        {/* rotating wireframe globe + great-circle network arcs */}
        <HeroGlobe />

        {/* live cursor-reactive particle constellation */}
        <HeroCanvas />

        {/* deep-space blueprint circles extending beyond the hero */}
        <div className="v2-deepspace" aria-hidden="true">
          <span className="v2-bp v2-bp-1" />
          <span className="v2-bp v2-bp-2" />
          <span className="v2-bp v2-bp-3" />
          <span className="v2-bp-coord v2-bp-coord-n">00°</span>
          <span className="v2-bp-coord v2-bp-coord-e">90°</span>
          <span className="v2-bp-coord v2-bp-coord-s">180°</span>
          <span className="v2-bp-coord v2-bp-coord-w">270°</span>
        </div>

        <div className="v2-rings" aria-hidden="true">
          <span className="v2-breath" />
          <span className="v2-ring v2-ring-1" />
          <span className="v2-ring v2-ring-2" />
          <span className="v2-ring v2-ring-3" />
          <span className="v2-measure" />
          <span className="v2-sweep" />
          <span className="v2-ring-tick" />
          {/* orbital satellite indicators */}
          <span className="v2-orbit v2-orbit-1"><i className="v2-sat" /></span>
          <span className="v2-orbit v2-orbit-2"><i className="v2-sat v2-sat-red" /></span>
          <span className="v2-orbit v2-orbit-3"><i className="v2-sat" /></span>
          {/* signal pulses traveling along circular paths */}
          <span className="v2-signal" />
          <span className="v2-signal v2-signal-red" />
          {/* rotating compass around center reticle */}
          <span className="v2-compass" />
        </div>

        {/* edge measurement rulers */}
        <span className="v2-ruler v2-ruler-t" aria-hidden="true" />
        <span className="v2-ruler v2-ruler-b" aria-hidden="true" />

        {/* JS-driven layers: particles, neural net, telemetry, acquisition, status */}
        <HeroFX />

        {/* hero corner brackets */}
        <i className="v2-cb v2-cb-tl v2-hero-cb" /><i className="v2-cb v2-cb-tr v2-hero-cb" />
        <i className="v2-cb v2-cb-bl v2-hero-cb" /><i className="v2-cb v2-cb-br v2-hero-cb" />

        {/* floating annotations */}
        <span className="v2-anno v2-anno-tr" aria-hidden="true">INDEXED // <ToolCountUp target={TOOLS.length} /> TOOLS</span>
        <span className="v2-anno v2-anno-bl" aria-hidden="true">BUILD 1.9.{new Date().getFullYear()}</span>

        {/* rotating hex emblem */}
        <span className="v2-hex" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="none" stroke="rgba(24,119,242,0.5)" strokeWidth="1" />
            <polygon points="50,18 80,35 80,65 50,82 20,65 20,35" fill="none" stroke="rgba(228,30,63,0.45)" strokeWidth="1" />
            <circle cx="50" cy="50" r="4" fill="#1877F2" />
          </svg>
        </span>

        {/* corner HUD statistics (shown in compact / search-primary compositions) */}
        <div className="v2-herostats" aria-hidden="true">
          <span className="v2-hs-cell"><b><ToolCountUp target={TOOLS.length} /></b><em>TOOLS</em></span>
          <span className="v2-hs-sep" />
          <span className="v2-hs-cell"><b>{SECTOR_COUNT}</b><em>CATEGORIES</em></span>
          <span className="v2-hs-sep" />
          <span className="v2-hs-cell"><b>{FREE_TO_TRY}</b><em>FREE TO TRY</em></span>
        </div>

        <div className="v2-hero-inner">
          <div className="v2-eyebrow">
            <i className="v2-haz" /><span>{"// "}DISCOVER + LEARN · THE AI DIRECTORY THAT TEACHES</span><i className="v2-haz" />
          </div>

          {/* static headline — the periodic glitch flicker read "hacker movie",
              off-reference for the scientific-atlas direction (and one less timer) */}
          <h1 className="v2-display" data-text="Find the right AI">
            Find the <span className="v2-display-blue">right AI</span><span className="v2-display-red">.</span>
          </h1>

          <HeroSearch />

          <HeroReadout />
          <PinnedStrip />
        </div>

        {/* ── ATLAS PANEL — full site index, WWF species-list style.
            Docked to the left edge on wide screens, stacks under the
            console on smaller ones. ── */}
        <aside className="v2-atlas" aria-label="Explore every section">
          <span className="v2-atlas-tag">▸ EXPLORE // FULL INDEX</span>
          {ATLAS.map((s) => (
            <Link key={s.href} href={s.href} className="v2-atlas-row">
              <i className="v2-atlas-dot" style={{ background: s.dot, boxShadow: `0 0 9px ${s.dot}` }} aria-hidden="true" />
              <span className="v2-atlas-name">{s.label}</span>
              {s.n !== null && <span className="v2-atlas-n">{s.n}</span>}
              <span className="v2-atlas-plus" aria-hidden="true">+</span>
            </Link>
          ))}
        </aside>

      </section>

      <Directory />
    </div>
  );
}
