"use client";

import Link from "next/link";
import { memo, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { TOOLS, slugify, type Tool } from "@/lib/tools";
import { tagsForTool, tagLabel, activeTags } from "@/lib/tags";
import { usePins, useCompare, MAX_COMPARE } from "@/lib/useToolStore";
import BrandMark from "./BrandMark";

// Capability + platform tags — the filtering dimension the single "sector" model lacked.
const CAP_TAG_IDS = [
  ...activeTags("capability").map((t) => t.id),
  ...activeTags("platform").map((t) => t.id),
];

const PRICING_FILTERS = ["All", "Free", "Freemium", "Paid"] as const;
type PriceFilter = (typeof PRICING_FILTERS)[number];
type SortMode = "sector" | "az" | "za";

const catParam = (c: string) => c.toLowerCase().replace(/\s+/g, "-");

// Pin/compare state is subscribed ONCE in ToolsBrowser and passed down as
// plain booleans, with Card wrapped in memo — so toggling one tool's pin
// only re-renders that one card, not all 165 (previously a shared
// window-event subscription in every card meant one pin click forced every
// card to re-render, a measured ~120ms main-thread block).
const Card = memo(function Card({
  tool,
  pinned,
  comparing,
  isFull,
  onTogglePin,
  onToggleCompare,
}: {
  tool: Tool;
  pinned: boolean;
  comparing: boolean;
  isFull: boolean;
  onTogglePin: (name: string) => void;
  onToggleCompare: (name: string) => void;
}) {
  return (
    <article className="tcard directory-card">
      <div className="directory-title">
        <BrandMark tool={tool} size={36} />
        <h3><Link href={`/tools/${slugify(tool.name)}`}>{tool.name}</Link></h3>
      </div>
      <p>{tool.description}</p>
      <div className="directory-bottom">
        <span className={`v2-pill v2-pill-${tool.pricing.toLowerCase()}`}>{tool.pricing}</span>
        {tool.isFeatured && <span className="directory-pick">Top pick</span>}
        <span className="tcard-tools ml-auto flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            className={`tcard-cmp ${comparing ? "is-on" : ""}`}
            onClick={() => onToggleCompare(tool.name)}
            disabled={!comparing && isFull}
            title={comparing ? "Remove from compare" : isFull ? `Compare is full (${MAX_COMPARE} max)` : "Add to compare"}
            aria-pressed={comparing} aria-label={"Compare " + tool.name}
          ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h17l-4-4m5 12H4l4 4"/></svg></button>
          <button
            type="button"
            className={`tcard-pin ${pinned ? "is-on" : ""}`}
            onClick={() => onTogglePin(tool.name)}
            title={pinned ? "Unpin tool" : "Pin tool"}
            aria-pressed={pinned} aria-label={"Pin " + tool.name}
          ><svg viewBox="0 0 24 24" aria-hidden="true"><path fill={pinned?"currentColor":"none"} d="m12 2 3.1 6.4 7 .9-5.1 5 1.25 7-6.25-3.4-6.25 3.4 1.25-7-5.1-5 7-.9Z"/></svg></button>
        </span>
      </div>
    </article>
  );
});

export default function ToolsBrowser() {
  const [saved,setSaved]=useState(false);
  const { pins,isPinned, toggle: togglePin } = usePins();
  const { inCompare, toggle: toggleCompare, isFull } = useCompare();
  const categories = useMemo(() => Array.from(new Set(TOOLS.map((t) => t.category))).sort(), []);
  const router = useRouter();
  const searchParams = useSearchParams();

  // ── initialise from URL (shareable / indexable filtered views) ──
  const initPrice = (() => {
    const v = (searchParams.get("license") || "").toLowerCase();
    return (PRICING_FILTERS.find((p) => p.toLowerCase() === v) ?? "All") as PriceFilter;
  })();
  const initCat = (() => {
    const v = (searchParams.get("sector") || "").toLowerCase();
    return categories.find((c) => catParam(c) === v) ?? "All";
  })();
  const initSort = (() => {
    const v = (searchParams.get("sort") || "").toLowerCase();
    return (["sector", "az", "za"].includes(v) ? v : "sector") as SortMode;
  })();

  const initTag = (() => {
    const v = (searchParams.get("tag") || "").toLowerCase();
    return CAP_TAG_IDS.includes(v) ? v : "All";
  })();

  const [term, setTerm] = useState("");
  const [price, setPrice] = useState<PriceFilter>(initPrice);
  const [cat, setCat] = useState<string>(initCat);
  const [tag, setTag] = useState<string>(initTag);
  const [sort, setSort] = useState<SortMode>(initSort);

  // Capability tags, with live counts under the current sector/price filters.
  const capTags = useMemo(() => activeTags("capability").concat(activeTags("platform")), []);

  // ── sync state → URL ──
  useEffect(() => {
    const params = new URLSearchParams();
    if (price !== "All") params.set("license", price.toLowerCase());
    if (cat !== "All") params.set("sector", catParam(cat));
    if (tag !== "All") params.set("tag", tag);
    if (sort !== "sector") params.set("sort", sort);
    const qs = params.toString();
    router.replace(qs ? `/tools?${qs}` : "/tools", { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [price, cat, tag, sort]);

  const filtered = useMemo(() => {
    const words = term.trim().toLowerCase().split(/\s+/);
    let list = TOOLS.filter(
      (t) =>
        ( !saved || isPinned(t.name) ) &&
        words.every(word => [t.name,t.category,t.description,...tagsForTool(t.name).map(tagLabel)].join(" ").toLowerCase().includes(word)) &&
        (price === "All" || t.pricing === price) &&
        (cat === "All" || t.category === cat) &&
        (tag === "All" || tagsForTool(t.name).includes(tag))
    );
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [price, cat, tag, sort, term, saved, isPinned]);

  const grouped = sort === "sector" && cat === "All" && tag === "All";

  return (
    <div>
      <div className="catalog-controls">
        <label className="catalog-search">Find a tool
          <input type="search" value={term} onChange={e=>setTerm(e.target.value)} placeholder="Name or keyword" />
        </label>
        <label>Category
          <select value={cat} onChange={e=>setCat(e.target.value)}>
            <option value="All">All</option>
            {categories.map(c=><option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Capability
          <select value={tag} onChange={e=>setTag(e.target.value)}>
            <option value="All">Any</option>
            {capTags.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </label>
        <label>Pricing
          <select value={price} onChange={e=>setPrice(e.target.value as PriceFilter)}>
            {PRICING_FILTERS.map(p=><option key={p} value={p}>{p==="All"?"Any price":p}</option>)}
          </select>
        </label>
        <label>Sort by
          <select value={sort} onChange={e=>setSort(e.target.value as SortMode)}>
            <option value="sector">Category</option><option value="az">Name A to Z</option><option value="za">Name Z to A</option>
          </select>
        </label>
      </div>
      <div className="catalog-status">
        <span role="status">{filtered.length} {filtered.length===1?"tool":"tools"}</span>
        <button className="star-filter" aria-pressed={saved} onClick={()=>setSaved(!saved)}>{saved?"★":"☆"} Pinned ({pins.length})</button>
        {(saved || term || price!=="All" || cat!=="All" || tag!=="All" || sort!=="sector") &&
          <button onClick={()=>{setSaved(false);setTerm("");setPrice("All");setCat("All");setTag("All");setSort("sector");}}>Clear filters</button>}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="tools-empty mono">{saved && !pins.length ? "Select the star on a tool to save it here. Clear filters to browse all tools." : "No matches. Try a different keyword or clear the filters."}</div>
      ) : grouped ? (
        <div className="space-y-12">
          {categories
            .filter((c) => filtered.some((t) => t.category === c))
            .map((c) => {
              const catTools = filtered.filter((t) => t.category === c);
              return (
                <section key={c} id={c.toLowerCase()}>
                  <div className="v2-catbar">

                    <h2 className="v2-catbar-name">{c}</h2>
                    <span className="v2-catbar-rule" />
                    <span className="v2-catbar-count">{String(catTools.length).padStart(2, "0")} TOOLS</span>
                  </div>
                  <div className="directory-grid">
                    {catTools.map((tool) => (
                      <Card
                        key={tool.name}
                        tool={tool}
                        pinned={isPinned(tool.name)}
                        comparing={inCompare(tool.name)}
                        isFull={isFull}
                        onTogglePin={togglePin}
                        onToggleCompare={toggleCompare}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
        </div>
      ) : (
        <div className="directory-grid">
          {filtered.map((tool) => (
            <Card
              key={tool.name}
              tool={tool}
              pinned={isPinned(tool.name)}
              comparing={inCompare(tool.name)}
              isFull={isFull}
              onTogglePin={togglePin}
              onToggleCompare={toggleCompare}
            />
          ))}
        </div>
      )}
    </div>
  );
}
