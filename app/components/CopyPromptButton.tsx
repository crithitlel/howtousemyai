"use client";

import { useState } from "react";

/* One-click copy for a prompt string. Shows brief COPIED feedback. */
export default function CopyPromptButton({ text,literal=false }: { text: string; literal?: boolean }) {
  const [copied, setCopied] = useState(false);

  const [failed,setFailed]=useState(false);
  const copy = async () => {
    try {
      // Structure templates store newlines as literal \n — restore them.
      await navigator.clipboard.writeText(literal ? text : text.replace(/\\n/g, "\n"));
      setFailed(false); setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setFailed(true);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`v2-copybtn${copied ? " is-copied" : ""}`}
      aria-live="polite" aria-label={failed ? "Select the text and copy manually" : copied ? "Copied" : "Copy prompt"}
    >
      {failed ? "Select text to copy" : copied ? "Copied ✓" : "Copy"}
    </button>
  );
}
