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

// Hand-drawn task glyphs use the same 24-unit grid as the menu.
const glyphs=[
  "M3 21l3-10 10-8 5 5-8 10-10 3Zm0 0 7-7m4-9 5 5M12 13a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  "m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  "M3 5h13v14H3zM16 10l6-4v12l-6-4",
  "M3 12a9 9 0 1 0 9-9H8M4 5l4-2-1 4m1 5 3 3 6-7",
  "M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M6 11l3-3 2 3 3-4",
  "M3 9h5l11-5v16L8 15H3zM8 9v6l2 6H7l-2-6m17-5v4",
  "M8 17V6l13-3v12M8 10l13-3M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0m13-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  "M3 3h18v18H3zM3 17l5-5 4 4 4-6 5 7M10 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
];
function TaskGlyph({index}:{index:number}){
  return <svg className="task-glyph" viewBox="0 0 24 24" aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[index]}/></svg>;
}

// A small cross-section of the hero's fibers, unique to each task.
function SignalTrace({index}:{index:number}){
  const peaks=[-19,13,-12,16,-16,10,-18,14];
  const i=index%peaks.length, node=46+((i*37)%111);
  return <svg className="signal-trace" viewBox="0 0 200 32" preserveAspectRatio="none" aria-hidden="true">
    {[-2,-1,0,1,2].map(j=><path key={j}
      d={`M0 ${16+j*2} C${node*.35} ${16+j*2} ${node*.62} ${16+peaks[i]+j*4} ${node} 16 S${node+(200-node)*.55} ${16+j*3} 200 ${16-j*2}`}
      fill="none" stroke={j===0?"#71baff":"#3087ff"} strokeWidth={j===0?1:.7}
      opacity={j===0?.92:.52} vectorEffect="non-scaling-stroke"/>)}
    <circle cx={node} cy="16" r="4" fill="#097cff" opacity=".38"/>
    <circle cx={node} cy="16" r="1.6" fill="#d9f4ff"/>
  </svg>;
}

const INDEX = [
  { label: "Writing", slug: "writing", n: TOOLS.filter(t=>t.category === "Writing").length },
  { label: "Coding", slug: "coding", n: TOOLS.filter(t=>t.category === "Coding").length },
  { label: "Video", slug: "video", n: TOOLS.filter(t=>t.category === "Video").length },
  { label: "Productivity", slug: "productivity", n: TOOLS.filter(t=>t.category === "Productivity").length },
  { label: "Research", slug: "research", n: TOOLS.filter(t=>t.category === "Research").length },
  { label: "Marketing", slug: "marketing", n: TOOLS.filter(t=>t.category === "Marketing").length },
  { label: "Music", slug: "music", n: TOOLS.filter(t=>t.category === "Music").length },
  { label: "Images", slug: "image-generation", n: TOOLS.filter(t=>t.category === "Image Generation").length },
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
              <TaskGlyph index={0}/>
            </span>
            <span className="v2-cell-name">{INDEX[0].label}</span>
            <span className="v2-cell-lede">
              Turn notes into a first draft, tighten a paragraph, or edit a long document.
            </span>
            <SignalTrace index={0}/>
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
            >
              <i className="v2-cb v2-cb-tl" />
              <i className="v2-cb v2-cb-tr" />
              <i className="v2-cb v2-cb-bl" />
              <i className="v2-cb v2-cb-br" />
              <span className="v2-cell-top">
                <span className="v2-cell-n">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <TaskGlyph index={i+1}/>
              </span>
              <span className="v2-cell-name">{c.label}</span>
              <SignalTrace index={i+1}/>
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
              <span>Browse all</span>
              <span className="v2-cell-go">Explore →</span>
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

        <div className="wf-grid v2-reveal">
          {WORKFLOWS.slice(0,4).map((w,index) =>
            <WorkflowCard key={w.slug} w={w} index={index} heading="h3"/>
          )}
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
            All {WORKFLOWS.length} workflows →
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
          {COMPARE.map((c) => (
            <Link
              prefetch={false}
              key={c.slug}
              href={`/compare/${c.slug}`}
              className="v2-duel v2-reveal"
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
        <NewsletterSignup secnum="[ 05 ]" className="v2-reveal" />
      </section>

      {/* ════ FOOTER CONSOLE ════ */}
      <SiteFooter textures={textures} />
    </>
  );
}
