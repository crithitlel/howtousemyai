import Link from "next/link";
import Logo from "./Logo";
import BrandMark from "./BrandMark";
import NewsletterSignup from "./NewsletterSignup";
import { TOOLS, slugify } from "@/lib/tools";
import { WORKFLOWS } from "@/lib/workflows";

/* ── Technical section-break divider ── */
function SectionBreak({
  code,
  label,
  reveal = true,
}: {
  code: string;
  label: string;
  reveal?: boolean;
}) {
  return (
    <div className={`v2-break${reveal ? " v2-reveal" : ""}`} aria-hidden="true">
      <span className="v2-break-code">{code}</span>
      <span className="v2-break-line" />
      <span className="v2-break-bars">
        {Array.from({ length: 16 }).map((_, i) => (
          <b key={i} />
        ))}
      </span>
      <span className="v2-break-node">◆</span>
      <span className="v2-break-label">{label}</span>
      <span className="v2-break-line" />
      <span className="v2-break-code v2-break-code-r">{">>>"}</span>
    </div>
  );
}

const INDEX = [
  { label: "WRITING", slug: "writing", n: TOOLS.filter(t=>t.category === "Writing").length },
  { label: "CODING", slug: "coding", n: TOOLS.filter(t=>t.category === "Coding").length },
  { label: "VIDEO", slug: "video", n: TOOLS.filter(t=>t.category === "Video").length },
  { label: "PRODUCTIVITY", slug: "productivity", n: TOOLS.filter(t=>t.category === "Productivity").length },
  { label: "RESEARCH", slug: "research", n: TOOLS.filter(t=>t.category === "Research").length },
  { label: "MARKETING", slug: "marketing", n: TOOLS.filter(t=>t.category === "Marketing").length },
  { label: "MUSIC", slug: "music", n: TOOLS.filter(t=>t.category === "Music").length },
  { label: "IMAGERY", slug: "image-generation", n: TOOLS.filter(t=>t.category === "Image Generation").length },
];

const COMPARE = [
  {
    slug: "chatgpt-vs-claude",
    a: "CHATGPT",
    b: "CLAUDE",
    label: "ASSISTANTS",
    code: "DUEL.01",
  },
  {
    slug: "midjourney-vs-chatgpt-images",
    a: "MIDJOURNEY",
    b: "ChatGPT Images",
    label: "IMAGERY",
    code: "DUEL.02",
  },
  {
    slug: "github-copilot-vs-cursor",
    a: "GITHUB COPILOT",
    b: "CURSOR",
    label: "CODE",
    code: "DUEL.03",
  },
];

export default function Directory({ textures = true }: { textures?: boolean }) {
  const featured = TOOLS.filter((t) => t.isFeatured).slice(0, 6);
  return (
    <>
      <SectionBreak
        code="SEC.01"
        label="DATABASE INDEX // SECTOR MANIFEST"
        reveal={false}
      />

      {/* ════ DATABASE INDEX ════ */}
      <section id="index" className="v2-sec">
        <div className="v2-sechead v2-reveal">
          <span className="v2-secnum">[ 01 ]</span>
          <h2 className="v2-sectitle">
            Browse by task
          </h2>
          <span className="v2-secmeta">
            {"// "}BROWSE BY SECTOR · {INDEX.length} CLASSIFICATIONS
          </span>
        </div>

        <div className="v2-grid v2-grid-index">
          {/* featured lead sector — wide 2×2 anchor cell breaks the uniform grid */}
          <Link
            prefetch={false}
            href={`/best-ai-for/${INDEX[0].slug}`}
            className="v2-cell v2-cell-feat v2-reveal"
          >
            <i className="v2-cb v2-cb-tl" />
            <i className="v2-cb v2-cb-tr" />
            <i className="v2-cb v2-cb-bl" />
            <i className="v2-cb v2-cb-br" />
            <span className="v2-cell-top">
              <span className="v2-cell-n">01</span>
              <span className="v2-cell-id">Featured category</span>
            </span>
            <span className="v2-cell-name">{INDEX[0].label}</span>
            <span className="v2-cell-lede">
              The deepest sector — {INDEX[0].n} assistants for drafting,
              editing, and long-form. Where most missions begin.
            </span>
            <span className="v2-cell-bars" aria-hidden="true">
              {Array.from({ length: 10 }).map((_, b) => (
                <i
                  key={b}
                  className={b < Math.round(INDEX[0].n / 2.2) ? "on" : ""}
                />
              ))}
            </span>
            <span className="v2-cell-foot">
              <span>{INDEX[0].n} TOOLS</span>
              <span className="v2-cell-go">Explore →</span>
            </span>
          </Link>
          {INDEX.slice(1).map((c, i) => (
            <Link
              prefetch={false}
              key={c.slug}
              href={`/best-ai-for/${c.slug}`}
              className="v2-cell v2-reveal"
              style={{ transitionDelay: `${(i + 1) * 45}ms` }}
            >
              <i className="v2-cb v2-cb-tl" />
              <i className="v2-cb v2-cb-tr" />
              <i className="v2-cb v2-cb-bl" />
              <i className="v2-cb v2-cb-br" />
              <span className="v2-cell-top">
                <span className="v2-cell-n">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <span className="v2-cell-id">
                  SEC.{String(i + 2).padStart(2, "0")}
                </span>
              </span>
              <span className="v2-cell-name">{c.label}</span>
              <span className="v2-cell-bars" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, b) => (
                  <i
                    key={b}
                    className={b < Math.round(c.n / 2.2) ? "on" : ""}
                  />
                ))}
              </span>
              <span className="v2-cell-foot">
                <span>{c.n} TOOLS</span>
                <span className="v2-cell-go">Explore →</span>
              </span>
            </Link>
          ))}
          {/* manifest CTA — fills the final cell as an intentional terminus, not a gap */}
          <Link
            prefetch={false}
            href="/best-ai-for"
            className="v2-cell v2-cell-cta v2-reveal"
            style={{ transitionDelay: `${INDEX.length * 45}ms` }}
          >
            <i className="v2-cb v2-cb-tl" />
            <i className="v2-cb v2-cb-tr" />
            <i className="v2-cb v2-cb-bl" />
            <i className="v2-cb v2-cb-br" />
            <span className="v2-cell-cta-mark" aria-hidden="true">
              +
            </span>
            <span className="v2-cell-name">All categories</span>
            <span className="v2-cell-foot">
              <span>View all tools</span>
              <span className="v2-cell-go">OPEN ▸</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ════ FEATURED TOOLS ════ */}
      <section className="v2-sec v2-sec-dark">
        <div className="v2-hero-grid v2-grid-faint" aria-hidden="true" />
        <div className="v2-sechead v2-reveal">
          <span className="v2-secnum v2-secnum-on-dark">[ 02 ]</span>
          <h2 className="v2-sectitle v2-on-dark">
            Featured tools
          </h2>
          <span className="v2-secmeta v2-secmeta-dark">
            {"// "}HIGHEST-SIGNAL INSTRUMENTS
          </span>
        </div>

        <div className="v2-targets v2-reveal">
          {/* primary */}
          {featured[0] && (
            <Link
              prefetch={false}
              href={`/tools/${slugify(featured[0].name)}`}
              className="v2-primary"
            >
              <i className="v2-cb v2-cb-tl v2-cb-on" />
              <i className="v2-cb v2-cb-tr v2-cb-on" />
              <i className="v2-cb v2-cb-bl v2-cb-on" />
              <i className="v2-cb v2-cb-br v2-cb-on" />
              <span className="v2-primary-tag">
                <i className="v2-dot v2-dot-red" />
                FEATURED · 01
              </span>
              <BrandMark tool={featured[0]} size={66} />
              <h3 className="v2-primary-name">{featured[0].name}</h3>
              <p className="v2-primary-desc">{featured[0].description}</p>
              <span className="v2-primary-link">VIEW TOOL ▸</span>
              <span className="v2-primary-cross" aria-hidden="true" />
            </Link>
          )}

          {/* secondary list */}
          <div className="v2-seclist">
            {featured.slice(1, 6).map((t, i) => (
              <Link
                prefetch={false}
                key={t.name}
                href={`/tools/${slugify(t.name)}`}
                className="v2-secitem"
              >
                <span className="v2-secitem-n">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <BrandMark tool={t} size={38} />
                <span className="v2-secitem-body">
                  <span className="v2-secitem-name">{t.name}</span>
                  <span className="v2-secitem-cat">{t.category}</span>
                </span>
                <span className="v2-secitem-sig" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="v2-secitem-arrow" aria-hidden="true">
                  ▸
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionBreak
        code="SEC.03"
        label="AI WORKFLOWS // COMPLETE MULTI-TOOL PLAYBOOKS"
      />

      {/* ════ WORKFLOWS — the core differentiator: complete tool chains ════ */}
      <section className="v2-sec">
        <div className="v2-sechead v2-reveal">
          <span className="v2-secnum">[ 03 ]</span>
          <h2 className="v2-sectitle">
            AI workflows
          </h2>
          <span className="v2-secmeta">
            {"// "}MISSION PLAYBOOKS · THE WHOLE JOB, NOT JUST ONE TOOL ·{" "}
            {WORKFLOWS.length} WORKFLOWS
          </span>
        </div>

        <div
          className="v2-grid v2-reveal"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          }}
        >
          {WORKFLOWS.slice(0, 4).map((w, i) => (
            <Link
              prefetch={false}
              key={w.slug}
              href={`/workflows/${w.slug}`}
              className="v2-cell v2-reveal"
              style={{ transitionDelay: `${i * 45}ms` }}
            >
              <i className="v2-cb v2-cb-tl" />
              <i className="v2-cb v2-cb-tr" />
              <i className="v2-cb v2-cb-bl" />
              <i className="v2-cb v2-cb-br" />
              <span className="v2-cell-top">
                <span className="v2-cell-n v2-cell-n-icon">{w.icon}</span>
                <span className="v2-cell-id">{w.difficulty.toUpperCase()}</span>
              </span>
              <span className="v2-cell-name">{w.title}</span>
              <span className="wf-card-flow" style={{ padding: "2px 0 4px" }}>
                {w.steps.map((s, b) => (
                  <span key={s.phase} className="wf-flow-step">
                    <span className="wf-flow-ico">{s.icon}</span>
                    {b < w.steps.length - 1 && (
                      <span className="wf-flow-arrow">→</span>
                    )}
                  </span>
                ))}
              </span>
              <span className="v2-cell-foot">
                <span>
                  {w.time} · {w.steps.length} STEPS
                </span>
                <span className="v2-cell-go">RUN ▸</span>
              </span>
            </Link>
          ))}
        </div>
        <div
          className="v2-reveal"
          style={{ textAlign: "center", marginTop: 26 }}
        >
          <Link
            prefetch={false}
            href="/workflows"
            className="v2-ctabtn"
            style={{ display: "inline-flex" }}
          >
            ◆ ALL {WORKFLOWS.length} WORKFLOWS
          </Link>
        </div>
      </section>

      <SectionBreak code="SEC.04" label="COMPARISONS // TOOL VS TOOL" />

      {/* ════ VERSUS ════ */}
      <section className="v2-sec">
        <div className="v2-sechead v2-reveal">
          <span className="v2-secnum">[ 04 ]</span>
          <h2 className="v2-sectitle">
            Compare tools
          </h2>
          <span className="v2-secmeta">
            {"// "}COMPARISONS · TWO TOOLS, HEAD-TO-HEAD
          </span>
        </div>

        <div className="v2-duels">
          {COMPARE.map((c, i) => (
            <Link
              prefetch={false}
              key={c.slug}
              href={`/compare/${c.slug}`}
              className="v2-duel v2-reveal"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <i className="v2-cb v2-cb-tl" />
              <i className="v2-cb v2-cb-tr" />
              <i className="v2-cb v2-cb-bl" />
              <i className="v2-cb v2-cb-br" />
              <span className="v2-duel-top">
                <span>{c.code}</span>
                <span>{c.label}</span>
              </span>
              <div className="v2-duel-body">
                <span className="v2-duel-side">{c.a}</span>
                <span className="v2-duel-vs">
                  <i />
                  VS
                  <i />
                </span>
                <span className="v2-duel-side">{c.b}</span>
              </div>
              <span className="v2-duel-link">VIEW VERDICT ▸</span>
            </Link>
          ))}
        </div>
      </section>

      <SectionBreak code="SEC.05" label="OPEN CHANNEL // TRANSMISSION RELAY" />

      {/* ════ TRANSMISSION (newsletter) ════ */}
      <section className="v2-sec v2-sec-dark v2-sec-news">
        <div className="v2-hero-grid v2-grid-faint" aria-hidden="true" />
        <NewsletterSignup secnum="[ 05 ]" className="v2-reveal" />
      </section>

      {/* ════ FOOTER CONSOLE ════ */}
      <footer className="v2-footer">
        <div className="v2-foot-grid">
          <div className="v2-foot-col">
            <span className="v2-foot-h">Explore</span>
            <Link prefetch={false} href="/tools">
              Tools
            </Link>
            <Link prefetch={false} href="/workflows">
              Workflows
            </Link>
            <Link prefetch={false} href="/compare">
              Compare
            </Link>
            <Link prefetch={false} href="/free">
              Free
            </Link>
            <Link prefetch={false} href="/best-ai-for">
              Use Cases
            </Link>
            <Link prefetch={false} href="/prompts">
              Prompts
            </Link>
            <Link prefetch={false} href="/glossary">
              Glossary
            </Link>
            <Link prefetch={false} href="/calculator">
              Cost Calculator
            </Link>
          </div>
          <div className="v2-foot-col">
            <span className="v2-foot-h">Company</span>
            <Link prefetch={false} href="/about">
              About
            </Link>
            <Link prefetch={false} href="/submit">
              Submit
            </Link>
            <Link prefetch={false} href="/privacy">
              Privacy
            </Link>
            <Link prefetch={false} href="/terms">
              Terms
            </Link>
          </div>
          <div className="v2-foot-brand">
            <div className="v2-foot-logo">
              <Logo size={20} />
              <span>
                HOWTOUSEMY<b>AI</b>
              </span>
            </div>
            <p className="v2-foot-mono">
              <span className="v2-tok">{TOOLS.length}</span> AI TOOLS ·{" "}
              <span className="v2-tok">
                {new Set(TOOLS.map((t) => t.category)).size}
              </span>{" "}
              CATEGORIES
            </p>
            <p className="v2-foot-mono v2-foot-dim">
              © {new Date().getFullYear()} HOWTOUSEMYAI // ALL SYSTEMS RESERVED
            </p>
            {textures && (
              <p className="v2-foot-mono v2-foot-dim">
                PLANET TEXTURES ·{" "}
                <a
                  href="https://www.solarsystemscope.com/textures/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  SOLAR SYSTEM SCOPE
                </a>{" "}
                · CC BY 4.0
              </p>
            )}
          </div>
        </div>
        <div className="v2-foot-bar" aria-hidden="true">
          {Array.from({ length: 60 }).map((_, i) => (
            <i key={i} />
          ))}
        </div>
      </footer>
    </>
  );
}
