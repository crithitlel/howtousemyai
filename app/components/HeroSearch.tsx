"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { slugify, type Tool } from "@/lib/tools";
import { searchTools } from "@/lib/search";

const PLACEHOLDERS = [
  "Create a YouTube video",
  "Write a cover letter",
  "Generate brand imagery",
  "Debug my source code",
];

function Frame({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`v2-frame ${className}`}>
      <i className="v2-cb v2-cb-tl" />
      <i className="v2-cb v2-cb-tr" />
      <i className="v2-cb v2-cb-bl" />
      <i className="v2-cb v2-cb-br" />
      {children}
    </div>
  );
}

// Owns the search box, typeahead, and typewriter placeholder — isolated from the
// rest of the homepage so keystrokes and the typewriter tick don't force a
// re-render of the entire page tree (hero + sectors + targets + workflows...).
export default function HeroSearch({
  onFocusChange,
  orbit = false,
}: {
  orbit?: boolean;
  onFocusChange?: (focused: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [ph, setPh] = useState("");
  const [sugOpen, setSugOpen] = useState(false);
  const [sugActive, setSugActive] = useState(-1);
  const [sugRect, setSugRect] = useState<{
    left: number;
    top: number;
    width: number;
    maxHeight: number;
    flip: boolean;
  } | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  const updateRect = () => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const viewport = window.visualViewport;
    const below =
      (viewport?.height ?? innerHeight) +
      (viewport?.offsetTop ?? 0) -
      r.bottom -
      18;
    const bar = document.querySelector(".orbit-nav header")?.getBoundingClientRect().bottom ?? 0;
    const above = r.top - Math.max(viewport?.offsetTop ?? 0,bar) - 18;
    const flip = below < 190 && above > below;
    setSugRect({
      left: r.left,
      top: flip ? r.top - 8 : r.bottom + 8,
      width: r.width,
      maxHeight: Math.max(75, flip ? above : below),
      flip,
    });
  };

  // Intent-aware suggestions (synonyms, capabilities, use-cases) — not just substring.
  const suggestions = useMemo(() => {
    const term = query.trim();
    if (!term) return [] as Tool[];
    return searchTools(term, 6) as unknown as Tool[];
  }, [query]);

  const submit = (q: string) => {
    const t = q.trim();
    if (!t) wrapRef.current?.querySelector("input")?.focus();
    if (t) router.push(`/recommend?q=${encodeURIComponent(t)}`);
  };

  const onSearchKey = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSugOpen(true);
      setSugActive((a) => Math.min(a + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSugActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter") {
      if (sugOpen && sugActive >= 0 && suggestions[sugActive]) {
        router.push(`/tools/${slugify(suggestions[sugActive].name)}`);
      } else {
        submit(query);
      }
    } else if (e.key === "Escape") {
      setSugOpen(false);
      setSugActive(-1);
    }
  };

  // keep typeahead popover anchored to the search box
  useEffect(() => {
    if (!sugOpen) return;
    updateRect();
    const on = () => updateRect();
    window.addEventListener("scroll", on, true);
    window.addEventListener("resize", on);
    window.visualViewport?.addEventListener("resize", on);
    window.visualViewport?.addEventListener("scroll", on);
    return () => {
      window.removeEventListener("scroll", on, true);
      window.removeEventListener("resize", on);
      window.visualViewport?.removeEventListener("resize", on);
      window.visualViewport?.removeEventListener("scroll", on);
    };
  }, [sugOpen]);

  useEffect(() => {
    if (sugOpen && sugActive >= 0)
      document
        .getElementById("tool-option-" + sugActive)
        ?.scrollIntoView({ block: "nearest" });
  }, [sugActive, sugOpen]);

  // typewriter
  useEffect(() => {
    if (orbit) return;
    let i = 0,
      pos = 0,
      del = false,
      timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const txt = PLACEHOLDERS[i];
      if (!del) {
        pos++;
        setPh(txt.slice(0, pos));
        if (pos === txt.length) {
          del = true;
          timer = setTimeout(tick, 1700);
          return;
        }
        timer = setTimeout(tick, 55);
      } else {
        pos--;
        setPh(txt.slice(0, pos));
        if (pos === 0) {
          del = false;
          i = (i + 1) % PLACEHOLDERS.length;
          timer = setTimeout(tick, 280);
          return;
        }
        timer = setTimeout(tick, 22);
      }
    };
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, [orbit]);

  return (
    <div className="v2-console-wrap" ref={wrapRef}>
      <Frame className="v2-console">
        <span className="v2-console-tag">DESCRIBE YOUR TASK</span>
        <div className="v2-console-row">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSugOpen(true);
              setSugActive(-1);
            }}
            onKeyDown={onSearchKey}
            onFocus={() => {
              onFocusChange?.(true);
              if (query.trim()) {
                setSugOpen(true);
                updateRect();
              }
            }}
            onBlur={() => {
              onFocusChange?.(false);
              setTimeout(() => setSugOpen(false), 120);
            }}
            aria-label="What do you want to do?"
            placeholder={
              orbit ? "Describe a task or search AI tools" : ph || "Describe your task…"
            }
            enterKeyHint="search"
            aria-autocomplete="list"
            aria-activedescendant={
              sugOpen && sugActive >= 0 ? "tool-option-" + sugActive : undefined
            }
            role="combobox"
            aria-expanded={sugOpen && suggestions.length > 0}
            aria-controls={sugOpen && suggestions.length ? "v2-sug-list" : undefined}
            autoComplete="off"
          />
          <button
            aria-label="Search"
            className="v2-cta"
            onClick={() => submit(query)}
          >
            {orbit ? (
              <svg
                width="30"
                height="30"
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                aria-hidden="true"
              >
                <path d="M3 16h25M17 5l11 11-11 11" />
              </svg>
            ) : (
              <>
                <span>Search</span>
                <i className="v2-cta-arrow">→</i>
              </>
            )}
          </button>
        </div>
      </Frame>

      {sugOpen && suggestions.length > 0 && (
        <div
          className="v2-sug"
          style={
            sugRect
              ? {
                  left: sugRect.left,
                  top: sugRect.top,
                  width: sugRect.width,
                  maxHeight: sugRect.maxHeight,
                  translate: sugRect.flip ? "0 -100%" : undefined,
                }
              : undefined
          }
        >
          <div className="v2-sug-head">
            Matching tools
            <span className="v2-sug-count">{suggestions.length}</span>
          </div>
          <div id="v2-sug-list" role="listbox" aria-label="Matching tools">
            {suggestions.map((t, i) => (
              <button
                key={t.name}
                id={"tool-option-" + i}
                role="option"
                tabIndex={-1}
                aria-selected={i === sugActive}
                className={`v2-sug-row ${i === sugActive ? "is-active" : ""}`}
                onMouseEnter={() => setSugActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => router.push(`/tools/${slugify(t.name)}`)}
              >
                <span className="v2-sug-ico">{t.icon}</span>
                <span className="v2-sug-name">{t.name}</span>
                <span className="v2-sug-meta">
                  {t.category} · {t.pricing}
                </span>
                <span className="v2-sug-go">↵</span>
              </button>
            ))}
          </div>
          <button
            className="v2-sug-foot"
            tabIndex={-1}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => submit(query)}
          >
            <span className="v2-sug-prompt">▸</span> Get a recommendation for “
            {query.trim()}”
          </button>
        </div>
      )}
    </div>
  );
}
