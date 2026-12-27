"use client";

import { useState } from "react";

/**
 * Shared newsletter signup panel. Reuses the v2-news styles from
 * globals.css so it matches the homepage transmission panel everywhere.
 * Posts to Formspree; success is only shown when the request actually lands.
 */
export default function NewsletterSignup({
  compact = false,
  secnum,
  className = "",
  title,
  lead,
  ctaLabel,
}: {
  compact?: boolean;
  secnum?: string;
  className?: string;
  title?: React.ReactNode;
  lead?: string;
  ctaLabel?: string;
}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || state === "busy") return;
    setState("busy");
    try {
      const res = await fetch("https://formspree.io/f/mbdwnbqb", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, _subject: "New subscriber" }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  return (
    <div className={`v2-frame v2-news${compact ? " v2-news-compact" : ""} ${className}`}>
      <i className="v2-cb v2-cb-tl" /><i className="v2-cb v2-cb-tr" />
      <i className="v2-cb v2-cb-bl" /><i className="v2-cb v2-cb-br" />
      {secnum && <span className="v2-secnum v2-secnum-on-dark">{secnum}</span>}
      <h2 className="v2-news-title">{title ?? "The weekly edit"}</h2>
      <p className="v2-news-lead">{lead ?? "A short list of AI tools worth trying and a practical way to use each one."}</p>
      {state === "done" ? (
        <p role="status" className="v2-news-done"><i className="v2-dot v2-dot-ok" />Thanks. We received your email.</p>
      ) : (
        <>
          <form className="v2-news-form" onSubmit={submit}>
            <span className="v2-news-pre">▸</span>
            <input
              type="email"
              autoComplete="email"
              aria-label="Email address"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={state === "busy"}
            />
            <button type="submit" disabled={state === "busy"}>
              {state === "busy" ? "Sending…" : (ctaLabel ?? "Subscribe")}
            </button>
          </form>
          {state === "error" && (
            <p className="v2-news-err" role="alert">We couldn’t submit your email. Please try again.</p>
          )}
        </>
      )}
    </div>
  );
}
