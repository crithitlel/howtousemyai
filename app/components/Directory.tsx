import Link from "next/link";
import WorkflowCard from "./WorkflowCard";
import SiteFooter from "./SiteFooter";
import BrandMark from "./BrandMark";
import NewsletterSignup from "./NewsletterSignup";
import { TOOLS, slugify } from "@/lib/tools";
import { WORKFLOWS } from "@/lib/workflows";

/* ── Technical section-break divider ── */
function SectionBreak({
  code,
  label,
}: {
  code: string;
  label: string;
}) {
  return (
    <div className="v2-break" aria-hidden="true">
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

// Hand-drawn task glyphs use the same 24-unit grid as the menu.
const glyphs=[
  "M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2 5h1m3 0h6M7 12h10M7 16h6",
  "m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  "M5 4h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm5 5 5 3-5 3Z",
  "M1.5 6.5 12 1l10.5 5.5L12 12Zm0 5L12 17l10.5-5.5m-21 5L12 22l10.5-5.5",
  "M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M6 11l3-3 2 3 3-4",
  "M3 9h5l11-5v16L8 15H3zM8 9v6l2 6H7l-2-6m17-5v4",
  "M8 17V6l13-3v12M8 10l13-3M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0m13-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  "M3 3h18v18H3zM3 17l5-5 4 4 4-6 5 7M10 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
];
function TaskGlyph({index}:{index:number}){
  return <svg className="task-glyph" viewBox="0 0 24 24" aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[index]}/></svg>;
}

const INDEX = [
  { label: "Writing", description: "Create, edit, and improve content with AI tools.", detail: "Turn notes into a first draft, tighten a paragraph, or edit a long document.", slug: "writing", n: TOOLS.filter(t=>t.category === "Writing").length },
  { label: "Coding", description: "Build, debug, and ship software faster with AI.", slug: "coding", n: TOOLS.filter(t=>t.category === "Coding").length },
  { label: "Video", description: "Generate, edit, and enhance videos with AI.", slug: "video", n: TOOLS.filter(t=>t.category === "Video").length },
  { label: "Productivity", description: "Work smarter, automate tasks, and get more done with AI.", slug: "productivity", n: TOOLS.filter(t=>t.category === "Productivity").length },
  { label: "Research", description: "Find sources, compare evidence, and check claims.", slug: "research", n: TOOLS.filter(t=>t.category === "Research").length },
  { label: "Marketing", description: "Plan campaigns and write copy for ads and emails.", slug: "marketing", n: TOOLS.filter(t=>t.category === "Marketing").length },
  { label: "Music", description: "Create a backing track, arrange a song, or clean up audio.", slug: "music", n: TOOLS.filter(t=>t.category === "Music").length },
  { label: "Images", description: "Generate images from text, edit photos, or remove backgrounds.", slug: "image-generation", n: TOOLS.filter(t=>t.category === "Image Generation").length },
];

const COMPARE = [
  {
    slug: "chatgpt-vs-claude",
    a: "ChatGPT",
    b: "Claude",
    label: "ASSISTANTS",
    code: "DUEL.01",
  },
  {
    slug: "midjourney-vs-chatgpt-images",
    a: "Midjourney",
    b: "ChatGPT Images",
    label: "IMAGES",
    code: "DUEL.02",
  },
  {
    slug: "github-copilot-vs-cursor",
    a: "GitHub Copilot",
    b: "Cursor",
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
      />

      {/* ════ DATABASE INDEX ════ */}
      <section id="index" className="v2-sec">
        <div className="v2-sechead">
          <h2 className="v2-sectitle">Browse by task</h2>
        </div>
        <div className="task-list">
          {INDEX.map(({label, description, detail, slug, n}, i) => (
            <Link prefetch={false} key={slug} href={`/best-ai-for/${slug}`} className="task-link" title={detail ?? `${n} tools`}>
              <TaskGlyph index={i} />
              <span className="sr-only">{n} tools</span>
              <h3>{label}</h3>
              <p>{description}</p>
              {detail && <span className="sr-only">{detail}</span>}
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m6 2 7 7-7 7"/></svg>
            </Link>
          ))}
        </div>
        <Link className="all-tasks" href="/best-ai-for">All categories →</Link>
      </section>

      {/* ════ FEATURED TOOLS ════ */}
      <section className="v2-sec v2-sec-dark">
        <div className="v2-hero-grid v2-grid-faint" aria-hidden="true" />
        <div className="v2-sechead">
          <span className="v2-secnum v2-secnum-on-dark">[ 02 ]</span>
          <h2 className="v2-sectitle v2-on-dark">
            Featured tools
          </h2>
          <Link className="all-tasks" href="/tools">All {TOOLS.length} tools →</Link>
          <span className="v2-secmeta v2-secmeta-dark">
            {"// "}HIGHEST-SIGNAL INSTRUMENTS
          </span>
        </div>

        <div className="v2-targets">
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
              <span className="v2-primary-link">View tool →</span>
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
        <div className="v2-sechead">
          <span className="v2-secnum">[ 03 ]</span>
          <h2 className="v2-sectitle">
            AI workflows
          </h2>
          <Link className="all-tasks" href="/workflows">All {WORKFLOWS.length} workflows →</Link>
          <span className="v2-secmeta">
            {"// "}MISSION PLAYBOOKS · THE WHOLE JOB, NOT JUST ONE TOOL ·{" "}
            {WORKFLOWS.length} WORKFLOWS
          </span>
        </div>

        <div className="wf-grid">
          {WORKFLOWS.slice(0,4).map((w,index) =>
            <WorkflowCard key={w.slug} w={w} index={index} heading="h3"/>
          )}
        </div>
      </section>

      <SectionBreak code="SEC.04" label="COMPARISONS // TOOL VS TOOL" />

      {/* ════ VERSUS ════ */}
      <section className="v2-sec">
        <div className="v2-sechead">
          <span className="v2-secnum">[ 04 ]</span>
          <h2 className="v2-sectitle">
            Compare tools
          </h2>
          <Link className="all-tasks" href="/compare">All comparisons →</Link>
          <span className="v2-secmeta">
            {"// "}COMPARISONS · TWO TOOLS, HEAD-TO-HEAD
          </span>
        </div>

        <div className="v2-duels">
          {COMPARE.map((c) => (
            <Link
              prefetch={false}
              key={c.slug}
              href={`/compare/${c.slug}`}
              className="v2-duel"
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
              <span className="v2-duel-link">View verdict →</span>
            </Link>
          ))}
        </div>
      </section>

      <SectionBreak code="SEC.05" label="OPEN CHANNEL // TRANSMISSION RELAY" />

      {/* ════ TRANSMISSION (newsletter) ════ */}
      <section className="v2-sec v2-sec-dark v2-sec-news">
        <div className="v2-hero-grid v2-grid-faint" aria-hidden="true" />
        <NewsletterSignup secnum="[ 05 ]" />
      </section>

      {/* ════ FOOTER CONSOLE ════ */}
      <SiteFooter textures={textures} />
    </>
  );
}
