"use client";

import { useMemo } from "react";
import Link from "next/link";
import { TOOLS, slugify, type Tool } from "@/lib/tools";
import { usePins } from "@/lib/useToolStore";

export default function PinnedStrip() {
  const { pins, toggle } = usePins();


  const tools = useMemo(
    () => pins.map((n) => TOOLS.find((t) => t.name === n)).filter(Boolean) as Tool[],
    [pins]
  );

  if (tools.length === 0) return null;

  return (
    <div className="v2-pinned" role="region" aria-label="Pinned tools">
      <span className="v2-pinned-tag">
        <i className="v2-pinned-star">★</i> Pinned
        <em>{tools.length}</em>
      </span>
      <div className="v2-pinned-rail">
        {tools.map((t) => (
          <span key={t.name} className="v2-pinned-chip">
            <Link className="v2-pinned-name" href={`/tools/${slugify(t.name)}`}>{t.name}</Link>
            <button
              className="v2-pinned-x"
              onClick={(e) => { e.stopPropagation(); toggle(t.name); }}
              aria-label={`Unpin ${t.name}`}
            >✕</button>
          </span>
        ))}
      </div>
    </div>
  );
}
