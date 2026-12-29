import Link from "next/link";
import Logo, { SITE_VERSION } from "./Logo";
import { TOOLS } from "@/lib/tools";

const CATEGORIES = new Set(TOOLS.map((t) => t.category)).size;

/* ──────────────────────────────────────────────────────────────
   SiteFooter — the shared footer console.
   Ported from the homepage source-of-truth (.v2-footer) so every
   route closes with the same diagnostics strip instead of a
   bespoke per-page footer.
   ────────────────────────────────────────────────────────────── */

export default function SiteFooter({ textures = false }: { textures?: boolean }) {
  return (
    <footer className="v2-footer">
      <div className="v2-foot-grid">
        <div className="v2-foot-col">
          <span className="v2-foot-h">Explore</span>
          <Link prefetch={false} href="/tools">Tools</Link>
          <Link prefetch={false} href="/lab">Local AI Lab</Link>
          <Link prefetch={false} href="/workflows">Workflows</Link>
          <Link prefetch={false} href="/compare">Compare</Link>
          <Link prefetch={false} href="/free">Free tools</Link>
          <Link prefetch={false} href="/best-ai-for">Use cases</Link>
          <Link prefetch={false} href="/prompts">Prompts</Link>
          <Link prefetch={false} href="/glossary">Glossary</Link>
          <Link prefetch={false} href="/calculator">Calculator</Link>
        </div>
        <div className="v2-foot-col">
          <span className="v2-foot-h">Company</span>
          <Link prefetch={false} href="/about">About</Link>
          <Link prefetch={false} href="/submit">Submit a tool</Link>
          <Link prefetch={false} href="/privacy">Privacy</Link>
          <Link prefetch={false} href="/terms">Terms</Link>
          <Link prefetch={false} href="/disclosure">Affiliate disclosure</Link>
        </div>
        <div className="v2-foot-brand">
          <div className="v2-foot-logo"><Logo size={20} /><span>HOWTOUSEMYAI</span><em>{SITE_VERSION}</em></div>
          <p className="v2-foot-mono"><span className="v2-tok">{TOOLS.length}</span> AI tools · <span className="v2-tok">{CATEGORIES}</span> categories</p>
          <p className="v2-foot-mono v2-foot-dim">© {new Date().getFullYear()} HowToUseMyAI. All rights reserved.</p>
          {textures && (
            <p className="v2-foot-mono v2-foot-dim">
              Planet textures ·{" "}
              <a
                href="https://www.solarsystemscope.com/textures/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Solar System Scope
              </a>{" "}
              · CC BY 4.0
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
