"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TOOLS, slugify } from "@/lib/tools";
import { searchTools } from "@/lib/search";
import { items } from "./v3/destinations";
import { usePins } from "@/lib/useToolStore";

type Item = {
  kind: "tool" | "page";
  label: string;
  sub: string;
  href: string;
  keywords: string;
};

const PAGES: Item[] = [
  { kind: "page", label: "Local AI Lab", sub: "Local models and training", href: "/lab", keywords: "ollama mlx llm local hardware memory fine tuning train karpathy wiki obsidian evaluate compare answers" },
  { kind: "page", label: "AI tool directory", sub: "Directory", href: "/tools", keywords: "tools directory all browse index" },
  { kind: "page", label: "AI workflows", sub: "Guides", href: "/workflows", keywords: "workflow workflows playbook multi tool chain blog video podcast campaign pitch deck app" },
  { kind: "page", label: "AI by use case", sub: "Categories", href: "/best-ai-for", keywords: "use case category best for writing coding" },
  { kind: "page", label: "Comparisons", sub: "Versus", href: "/compare", keywords: "compare vs versus matchup" },
  { kind: "page", label: "Free AI tools", sub: "No cost", href: "/free", keywords: "free no cost zero" },
  { kind: "page", label: "Prompts", sub: "Editable examples", href: "/prompts", keywords: "prompts templates examples writing" },
  { kind: "page", label: "Glossary", sub: "AI terminology", href: "/glossary", keywords: "definitions glossary terms" },
  { kind: "page", label: "Cost calculator", sub: "Monthly spending", href: "/calculator", keywords: "price calculator cost budget subscriptions" },
  { kind: "page", label: "Recommend a tool", sub: "Search by task", href: "/recommend", keywords: "recommend match suggest find help" },
  { kind: "page", label: "Submit a tool", sub: "Contribute", href: "/submit", keywords: "submit add contribute new tool" },
];

const icons = new Map(items.map(([,href,path])=>[href,path]));
icons.set("/recommend","M12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9Z");
icons.set("/submit","M12 4v16M4 12h16");

const TOOL_ITEMS: Item[] = TOOLS.map((t) => ({
  kind: "tool",
  label: t.name,
  sub: `${t.category} · ${t.pricing}`,
  href: `/tools/${slugify(t.name)}`,
  keywords: `${t.name} ${t.category} ${t.pricing} ${t.description}`.toLowerCase(),
}));

const TOOL_BY_NAME = new Map(TOOL_ITEMS.map((t) => [t.label, t]));

// Controlled body: mounted only while open. The hotkey listener lives in
// CommandPaletteLauncher so this module (which pulls in the full TOOLS list
// and search engine) is code-split out of every page's initial bundle and
// only downloads on first ⌘K.
export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const overlay = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const { pins } = usePins();

  const pinnedItems = useMemo(
    () => pins.map((n) => TOOL_BY_NAME.get(n)).filter(Boolean) as Item[],
    [pins]
  );

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) {
      const featured = TOOL_ITEMS.filter((t) => TOOLS.find((x) => x.name === t.label)?.isFeatured && !pins.includes(t.label));
      return [...pinnedItems.slice(0, 4), ...PAGES, ...featured.slice(0, 3)];
    }
    // Pages: simple name/keyword match. Tools: intent-aware engine (synonyms,
    // capabilities, use-cases) so "photo editor" / "free chatgpt alternative" resolve.
    const pageHits = PAGES.filter((p) => p.label.toLowerCase().includes(term) || p.keywords.includes(term));
    const toolHits = searchTools(term, 12).map((t) => TOOL_BY_NAME.get(t.name)).filter(Boolean) as Item[];
    return [...pageHits, ...toolHits].slice(0, 12);
  }, [q, pins, pinnedItems]);

  const close = useCallback(() => {
    setQ("");
    setActive(0);
    onClose();
  }, [onClose]);

  const go = useCallback(
    (it: Item | undefined) => {
      if (!it) return;
      close();
      router.push(it.href);
    },
    [close, router]
  );

  // focus input + lock scroll while mounted (mounted ⇔ open)
  useEffect(() => {
    const trigger=document.activeElement;
    const previous=document.body.style.overflow;
    const viewport=window.visualViewport;
    function fit(){
      if(!overlay.current || !viewport)return;
      overlay.current.style.height=viewport.height+"px";
      overlay.current.style.top=viewport.offsetTop+"px";
    }
    fit();
    viewport?.addEventListener("resize",fit);
    viewport?.addEventListener("scroll",fit);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      clearTimeout(t);
      viewport?.removeEventListener("resize",fit);
      viewport?.removeEventListener("scroll",fit);
      document.body.style.overflow = previous;
      if(trigger instanceof HTMLElement && trigger.isConnected)trigger.focus({preventScroll:true});
    };
  }, []);

  // keep active item in view
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.max(0, Math.min(a + 1, results.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    }
  };

  return (
    <div ref={overlay} className="cmdk-overlay" onClick={close} role="dialog" aria-modal="true" aria-label="Search the site"
      onKeyDown={e=>{
        if(e.key!=="Tab")return;
        e.preventDefault();
        const input=inputRef.current;
        if(document.activeElement===input)e.currentTarget.querySelector<HTMLButtonElement>(".search-close")?.focus();
        else input?.focus();
      }}>
      <div className="cmdk-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-head">
          <svg className="search-glass" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input
            ref={inputRef}
            className="cmdk-input" role="combobox" aria-label="Search tools and pages"
            aria-expanded="true" aria-controls="site-results" aria-autocomplete="list"
            aria-activedescendant={results[active]?"site-result-"+active:undefined}
            placeholder="Search tools and pages…"
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={onInputKey}
            spellCheck={false}
            autoComplete="off"
          />
          <button className="search-close" type="button" aria-label="Close search" onClick={close}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>
          </button>
        </div>

        <div className="cmdk-list" id="site-results" role="listbox" aria-label="Matching pages and tools" ref={listRef}>
          {results.length === 0 && (
            <div className="cmdk-empty">No matches found</div>
          )}
          {results.map((it, i) => (
            <button
              key={it.href}
              data-idx={i} id={"site-result-"+i} role="option" aria-selected={active===i} tabIndex={-1}
              onMouseDown={e=>e.preventDefault()}
              className={`cmdk-row ${i === active ? "is-active" : ""}`}
              onPointerMove={e=>{if(e.pointerType==="mouse")setActive(i);}}
              onClick={() => go(it)}
            >
              <span className="cmdk-ico" aria-hidden="true">{it.kind==="page"?
                <svg width="18" height="18" viewBox="0 0 24 24"><path d={icons.get(it.href)}/></svg>:it.label[0]}</span>
              <span className="cmdk-label">{it.label}</span>
              <span className="cmdk-sub">{it.sub}</span>
              {it.kind === "tool" && pins.includes(it.label) && <span className="cmdk-pinmark">★</span>}
              {q.trim() && <span className="cmdk-kind">{it.kind === "page" ? "Page" : "Tool"}</span>}
              <svg className="result-arrow" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>
            </button>
          ))}
        </div>

        <div className="cmdk-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Open</span>
          <span><kbd>ESC</kbd> Close</span>
          <span className="cmdk-foot-r">{results.length} {results.length===1?"result":"results"}</span>
        </div>
      </div>
    </div>
  );
}
