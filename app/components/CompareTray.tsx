"use client";

import ExternalArrow from "@/app/components/ExternalArrow";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { TOOLS, slugify, type Tool } from "@/lib/tools";
import { useCompare, MAX_COMPARE } from "@/lib/useToolStore";
import { findCompareSlug } from "@/lib/compareSlugs";
import { getToolUrl } from "@/lib/affiliates";
import BrandMark from "./BrandMark";

export default function CompareTray() {
  const { compare, remove, clear } = useCompare();

  const tools = useMemo(
    () => compare.map((n) => TOOLS.find((t) => t.name === n)).filter(Boolean) as Tool[],
    [compare]
  );

  return tools.length ? <ActiveTray tools={tools} remove={remove} clear={clear} /> : null;
}

// Unmounting the empty tray resets the drawer and releases its scroll lock.
function ActiveTray({ tools, remove, clear }: { tools: Tool[] } & Pick<ReturnType<typeof useCompare>, "remove" | "clear">) {
  const [open, setOpen] = useState(false);

  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open || !dialog.current) return;
    const node = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    node.showModal();
    return () => {
      node.close();
      document.body.style.overflow = previous;
    };
  }, [open]);

  const verdictSlug = tools.length === 2 ? findCompareSlug(tools[0].name, tools[1].name) : null;
  return (
    <>
      {/* floating tray */}
      <div className={`cmp-tray ${open ? "is-hidden" : ""}`} role="region" aria-label="Compare tray">
        <span className="cmp-tray-tag mono">
          {tools.length} selected
        </span>
        <div className="cmp-tray-chips">
          {tools.map((t) => (
            <span key={t.name} className="cmp-chip">
              <span className="cmp-chip-name">{t.name}</span>
              <button className="cmp-chip-x" onClick={() => remove(t.name)} aria-label={`Remove ${t.name}`}>✕</button>
            </span>
          ))}
        </div>
        <button className="cmp-tray-clear" onClick={clear}>Clear</button>
        <button
          className="cmp-tray-go"
          onClick={() => setOpen(true)}
          disabled={tools.length < 2}
        >
          {tools.length===1?"Select one more":"Compare"}
        </button>
      </div>

      {/* drawer */}
      {open && (
        <dialog ref={dialog} className="cmp-overlay" aria-label="Compare tools"
          onCancel={()=>setOpen(false)} onClick={()=>setOpen(false)}>
          <div className="cmp-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cmp-drawer-head">
              <h2 className="cmp-drawer-title">Compare tools</h2>
              <span className="cmp-count">{tools.length} of {MAX_COMPARE}</span>
              <button className="cmp-drawer-close" onClick={() => setOpen(false)} aria-label="Close comparison">✕</button>
            </div>

            <div className="cmp-grid" style={{ gridTemplateColumns: `repeat(${tools.length}, minmax(0,1fr))` }}>
              {tools.map((t) => (
                <div key={t.name} className="cmp-col">
                  <button className="cmp-col-x" onClick={() => { if(tools.length===2)setOpen(false); remove(t.name); }} aria-label={`Remove ${t.name}`}>✕</button>
                  <div className="cmp-col-head">
                    <BrandMark tool={t} size={38} />
                    <Link href={`/tools/${slugify(t.name)}`} className="cmp-col-name" onClick={() => setOpen(false)}>{t.name}</Link>
                  </div>

                  <div className="cmp-row">
                    <span className="cmp-row-k mono">Category</span>
                    <span className="cmp-row-v">{t.category}</span>
                  </div>
                  <div className="cmp-row">
                    <span className="cmp-row-k mono">Pricing</span>
                    <span className={`self-start v2-pill v2-pill-${t.pricing.toLowerCase()}`}>{t.pricing}</span>
                  </div>
                  <div className="cmp-row cmp-row-desc">

                    <span className="cmp-row-v">{t.description}</span>
                  </div>

                  <div className="cmp-col-actions">
                    <Link href={`/tools/${slugify(t.name)}`} className="cmp-act-dossier" onClick={() => setOpen(false)}>Guide →</Link>
                    <a href={getToolUrl(t.name, t.url)} target="_blank" rel="sponsored noopener noreferrer" className="cmp-act-visit">Visit <ExternalArrow /></a>
                  </div>
                </div>
              ))}
            </div>

            <div className="cmp-drawer-foot">
              {verdictSlug ? (
                <Link href={`/compare/${verdictSlug}`} className="cmp-verdict-btn" onClick={() => setOpen(false)}>
                  Read the full comparison →
                </Link>
              ) : (
                <span className="cmp-foot-note mono">Open a guide for examples and tips.</span>
              )}
              <button className="cmp-foot-clear" onClick={() => { clear(); setOpen(false); }}>Clear all</button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
