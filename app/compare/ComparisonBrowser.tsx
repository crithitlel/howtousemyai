"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type Pair = { slug: string; tool1: string; tool2: string; category: string };

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "");
const categoryName = (value: string) =>
  value === "SEO" ? value : value[0] + value.slice(1).toLowerCase();

// Reverse-order guides have their own editorial content and URLs.
function groupPairs(pairs: Pair[]) {
  const groups = new Map<string, Pair[]>();
  for (const pair of pairs) {
    const key = [pair.tool1, pair.tool2].sort().join("|");
    const group = groups.get(key);
    if (group) group.push(pair);
    else groups.set(key, [pair]);
  }
  return [...groups.values()];
}

export default function ComparisonBrowser({ pairs }: { pairs: Pair[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const categories = [...new Set(pairs.map(pair => pair.category))].sort();
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  const results = groupPairs(pairs.filter(pair => {
    if (category && pair.category !== category) return false;
    const match = normalize([pair.tool1, pair.tool2, pair.category, pair.slug].join(" "));
    return words.every(word => match.includes(word));
  }));
  return (
    <>
      <div className="pair-controls" role="search" aria-label="Find comparisons">
        <label>
          <span>Search comparisons</span>
          <input ref={search} type="search" placeholder="Enter one or two tool names"
            value={query} onChange={e => setQuery(e.target.value)} />
        </label>
        <label>
          <span>Category</span>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c} value={c}>{categoryName(c)}</option>)}
          </select>
        </label>
        <div className="pair-summary">
          <span role="status" aria-atomic="true">{results.length} {results.length === 1 ? "pair" : "pairs"}</span>
          <button type="button" disabled={!query && !category} onClick={() => {
            setCategory("");
            setQuery("");
            search.current?.focus();
          }}>Clear filters</button>
        </div>
      </div>
      {results.length === 0 && (
        <p className="pair-empty">No comparisons found. Try one tool name or choose another category.</p>
      )}
      <div className="pair-grid">
        {results.map(([pair, ...others]) => (
          <article className="pair-card" key={pair.slug}>
            <Link className="pair-main" href={`/compare/${pair.slug}`} prefetch={false}>
              <span>{categoryName(pair.category)}</span>
              <h2>{pair.tool1} <span>vs</span> {pair.tool2}</h2>
              <span>Compare <span aria-hidden="true">→</span></span>
            </Link>
            {others.map(other => (
              <Link className="pair-reverse" key={other.slug} href={`/compare/${other.slug}`} prefetch={false}>
                {other.tool1} vs {other.tool2} →
              </Link>
            ))}
          </article>
        ))}
      </div>
    </>
  );
}
