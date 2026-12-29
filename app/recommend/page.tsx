"use client";

import ExternalArrow from "@/app/components/ExternalArrow";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { slugify } from "@/lib/tools";
import { findGuide } from "@/lib/taskGuides";
import { searchTools } from "@/lib/search";
import { findCompareSlug } from "@/lib/compareSlugs";
import PromptCard from "../components/PromptCard";
import { getToolUrl } from "@/lib/affiliates";

// Step-by-step detail data for top tools
const TOOL_DETAILS: Record<string,{bestFor:string;steps:string[]}> = {
  "ChatGPT": {
    "bestFor": "Try a project handoff with a short set of notes.",
    "steps": [
      "Open chatgpt.com. Remove confidential information from your notes.",
      "Paste the notes and ask for a handoff with a named owner and deadline for each task.",
      "Check every owner and date. Ask it to mark missing details as unknown."
    ]
  },
  "Claude": {
    "bestFor": "Try comparing a draft with its original brief.",
    "steps": [
      "Provide a redacted brief and label the draft separately.",
      "Ask for one passage that satisfies each requirement and a list of missing details.",
      "Check the quoted passages before revising the weakest section."
    ]
  },
  "Jasper": {
    "bestFor": "Marketing copy and ads, Product descriptions at scale, Content briefs and SEO articles",
    "steps": [
      "Sign in at jasper.ai and set up your brand voice.",
      "Choose a template, Blog Post, Ad Copy, Product Description, etc.",
      "Generate, review, and export content directly to your CMS."
    ]
  },
  "Copy.ai": {
    "bestFor": "Ad copy for Facebook and Google, Email nurture sequences, Social media captions",
    "steps": [
      "Sign in at copy.ai.",
      "Choose a workflow, Blog Post Wizard, Ad Copy, Email Sequence, etc.",
      "Enter your product or topic and generate multiple variants to choose from."
    ]
  },
  "Grammarly": {
    "bestFor": "Emails and professional documents, Grammar and spelling fixes, Tone adjustment for different audiences",
    "steps": [
      "Open a draft in a supported editor and select the audience.",
      "Review each proposed change beside the original sentence.",
      "Read the revised version aloud. Restore any wording that changes the meaning."
    ]
  },
  "Writesonic": {
    "bestFor": "AI search visibility, Source audits, Content planning",
    "steps": [
      "Choose a product and three questions a buyer might ask.",
      "Review the sources cited for those questions.",
      "Correct outdated facts on your own pages and check again later."
    ]
  },
  "Hemingway Editor": {
    "bestFor": "Simplifying dense writing, Improving readability scores, Removing filler words and passive voice",
    "steps": [
      "Go to hemingwayapp.com, no account needed.",
      "Paste your text and review the color-coded highlights.",
      "Fix red (very hard) and yellow (hard) sentences, then check the readability grade."
    ]
  },
  "Wordtune": {
    "bestFor": "Rewriting awkward sentences, Adjusting formality level, Non-native English improvement",
    "steps": [
      "Install the Wordtune extension at wordtune.com.",
      "Highlight any sentence in your document or email.",
      "Choose from suggested rewrites, casual, formal, shorter, or longer."
    ]
  },
  "Midjourney": {
    "bestFor": "Concept art and illustrations, Editorial and marketing visuals, Brand imagery and mood boards",
    "steps": [
      "Open the Create page on midjourney.com and check your plan.",
      "Write a short description of the subject, setting and light. Put parameters such as --ar 3:2 at the end.",
      "Compare the variations at thumbnail size before refining one image."
    ]
  },
  "ChatGPT Images": {
    "bestFor": "Product mockups, Editorial illustrations, Image edits",
    "steps": [
      "Open ChatGPT and describe the intended format and audience.",
      "Specify the subject, lighting and where to leave space for text.",
      "Request one change at a time and inspect small details at full size."
    ]
  },
  "Stable Diffusion": {
    "bestFor": "Local image workflows, Controlled comparisons with a fixed seed, Iterative image editing",
    "steps": [
      "Choose a model and interface that fit your hardware and license requirements.",
      "Describe the subject and lighting, then generate a small test image.",
      "Record the seed and settings. Change one setting at a time to compare the result."
    ]
  },
  "Clipdrop": {
    "bestFor": "Image background removal and replacement, Photo relighting and enhancement, Image upscaling",
    "steps": [
      "Go to clipdrop.co and choose the tool you need.",
      "Upload your image and let the AI process it automatically.",
      "Download the result or chain multiple tools together."
    ]
  },
  "Cursor": {
    "bestFor": "Codebase-wide refactoring, Multi-file edits, Understanding unfamiliar codebases",
    "steps": [
      "Download Cursor at cursor.sh, it imports your VS Code settings automatically.",
      "Press Cmd+K to edit inline, or Cmd+L to open the chat panel.",
      "Use @ to reference specific files, folders, or docs in your prompt."
    ]
  },
  "Kiro": {
    "bestFor": "Feature specs, Planning changes, Writing tests",
    "steps": [
      "Open a project you control in Kiro.",
      "Describe one feature and the behavior that must stay unchanged.",
      "Review the proposed tasks, implement one and run its acceptance test."
    ]
  },
  "Notion AI": {
    "bestFor": "Summarizing meeting notes, Drafting documents in Notion, Action item extraction",
    "steps": [
      "Open a meeting page you have permission to share.",
      "Ask for a list of decisions, owners and due dates, with missing values flagged.",
      "Verify each task against the notes before assigning it."
    ]
  },
  "Jacquard": {
    "bestFor": "Subject lines, Messaging tests, Brand consistency",
    "steps": [
      "Choose one campaign and a success metric.",
      "Provide approved product facts and wording constraints.",
      "Test one copy change against your existing version."
    ]
  },
  "Akkio": {
    "bestFor": "Predictive analytics without coding, Lead scoring models, Churn prediction",
    "steps": [
      "Use a de-identified campaign report.",
      "Choose a shared metric and date range for both segments.",
      "Reconcile totals against the original export."
    ]
  },
  "Juicebox": {
    "bestFor": "Candidate sourcing, Shortlist review, Recruiter outreach",
    "steps": [
      "Write the skills required for the role.",
      "Check a small sample of results against those criteria.",
      "Verify qualifications and review each message before sending."
    ]
  },
  "Rytr": {
    "bestFor": "Contact notes, Follow-up planning, Meeting reminders",
    "steps": [
      "Add a test contact and a short note.",
      "Set a reminder tied to the next agreed step.",
      "Review the note and confirm the timing before sending a message."
    ]
  },
  "Longshot AI": {
    "bestFor": "Factually accurate blog posts, Research-backed articles, SEO long-form content",
    "steps": [
      "Create an account at longshot.ai.",
      "Enter your topic and let FactGPT pull in real-time research sources.",
      "Generate the full article and verify citations before publishing."
    ]
  },
  "Nano Banana": {
    "bestFor": "Scene variations, Product backgrounds, Illustration",
    "steps": [
      "Choose image creation in Gemini if available.",
      "Describe the scene and any features that must stay unchanged.",
      "Compare the result with the source before exporting."
    ]
  },
  "Devin Desktop": {
    "bestFor": "Refactoring, Test coverage, Code navigation",
    "steps": [
      "Open the project in Devin Desktop.",
      "Ask the agent to identify where a feature is implemented and propose one small edit.",
      "Run the relevant tests and inspect each changed file."
    ]
  },
  "Bolt.new": {
    "bestFor": "Full-stack app prototyping, No-setup browser development, Rapid MVP creation",
    "steps": [
      "Go to bolt.new — no account needed to start.",
      "Describe the app you want to build in plain English.",
      "Bolt generates and runs the code live; iterate by chatting with it."
    ]
  },
  "Google Flow": {
    "bestFor": "Write a shot list, Test a camera move, Review continuity",
    "steps": [
      "Open Flow and check which video options are available in your account.",
      "Describe the opening frame, the action and where the shot ends.",
      "Watch the clip twice, once for subject motion and once for unwanted camera movement."
    ]
  },
  "Kling AI": {
    "bestFor": "Realistic AI video generation, Image-to-video animation, Long AI video clips",
    "steps": [
      "Create an account at klingai.com.",
      "Choose Text to Video or Image to Video and enter your prompt.",
      "Select duration and quality settings, then generate and download."
    ]
  },
  "Gemini": {
    "bestFor": "Research with Google Search grounding, Google Workspace integration, Long document analysis",
    "steps": [
      "Open Gemini and add material you are allowed to share.",
      "Ask which details differ between the screenshot and the brief.",
      "Check the differences against the source before acting."
    ]
  },
  "Askli": {
    "bestFor": "Website support, Product FAQs, Customer onboarding",
    "steps": [
      "Start with public help articles.",
      "Test several common questions and one that the articles do not cover.",
      "Verify each answer and the fallback before publishing."
    ]
  },
  "HiBob FP&A": {
    "bestFor": "Budget review, Forecasts, Variance analysis",
    "steps": [
      "Set up a sample period.",
      "Map the same accounts in the budget and actuals.",
      "Reconcile totals before interpreting any differences."
    ]
  },
  "Gemini Notebook": {
    "bestFor": "Study guides, Source comparison, Reading notes",
    "steps": [
      "Create a notebook and add sources you have permission to use.",
      "Ask which claims appear in both sources and which appear in only one.",
      "Open the citations and check the original wording."
    ]
  }
};

function RecommendResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") ?? "";
  const tools = searchTools(query);
  const guide = tools[0]?.reason ? findGuide(query) : undefined;
  const pair = tools.length===2 && tools[0].score===tools[1].score && /\b(vs|versus|compare|or|and|with)\b/i.test(query);
  const comparison = tools.length>1 ? findCompareSlug(tools[0].name,tools[1].name) : null;
  const [active,setActive] = useState("");
  const view = active===query && guide?.prompt ? "prompt" : "check";
  const options = guide?.prompt;

  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <main className="v2-page">
        <div className="v2-pagehead">
          <div className="v2-crumb">
            <Link href="/">HOME</Link>
            <i>{"//"}</i>
            <span className="v2-crumb-cur">MATCH</span>
          </div>
          <h1 className="v2-pagetitle">{pair ? "Compare tools" : guide?.title || (query ? "Your matches" : "Find an AI tool")}</h1>
          <form className="match-search" action="/recommend" role="search">
            <input key={query} name="q" type="search" aria-label="Describe your task" placeholder="What do you want to do?" defaultValue={query} required />
            <button>Search</button>
          </form>
          <p className="match-status">{tools.length ? `${tools.length} ${tools.length === 1 ? "match" : "matches"} for “${query}”` : query ? "No matches yet. Try a broader task or browse all tools." : "Try a task like “edit a photo” or “build an app”."}</p>
        </div>

        {comparison && <Link className="read-compare" href={"/compare/"+comparison}>
          Compare {tools[0].name} and {tools[1].name} <span aria-hidden="true">→</span>
        </Link>}
        {!tools.length && <nav className="recovery" aria-label="Try another search">
          {["Edit a photo","Write an email","Summarize a PDF","Transcribe a podcast"].map(task=>
            <Link key={task} href={"/recommend?q="+encodeURIComponent(task)}>{task}</Link>)}
        </nav>}
        <div className={guide ? "guided-layout" : ""}>
        <div className="v2-stack matches">
          {tools.map((tool, i) => {
            const details = guide || pair ? undefined : TOOL_DETAILS[tool.name];
            const toolSlug = slugify(tool.name);
            const pillClass = `v2-pill v2-pill-${tool.pricing.toLowerCase()}`;
            return (
              <article key={tool.name} className="v2-panel v2-trow">
                <i className="v2-cb v2-cb-tl" /><i className="v2-cb v2-cb-tr" /><i className="v2-cb v2-cb-bl" /><i className="v2-cb v2-cb-br" />
                <span className="v2-trow-rank">{pair ? (i===0?"A":"B") : String(i + 1).padStart(2, "0")}</span>
                <div className="v2-trow-body">
                  <div className="v2-trow-head">
                    <Link className="v2-trow-name" href={`/tools/${toolSlug}`}>{tool.name}</Link>
                    {guide && i === 0 && <span className="v2-toppick">START HERE</span>}
                    <span className={pillClass}>{tool.pricing}</span>

                  </div>
                  <p className="v2-trow-desc">{tool.reason ?? tool.description}</p>
                  {details && <details className="match-guide">
                    <summary>How to get started</summary>
                    <p>{details.bestFor}</p>
                    <ol>{details.steps.map(step => <li key={step}>{step}</li>)}</ol>
                  </details>}
                  <div className="match-links">
                    <Link href={`/tools/${toolSlug}`}>View guide →</Link>
                    <a href={getToolUrl(tool.name, tool.url)} target="_blank" rel="noopener noreferrer">Visit {tool.name} <ExternalArrow /></a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {guide && <aside className="field-note">
          <svg viewBox="0 0 300 84" width="300" height="84" aria-hidden="true">
            {Array.from({length:24},(_,i)=><path key={i} d={`M0 53 C80 ${50-i},96 ${i*4-35},150 42 S225 ${74-i*4},300 31`} fill="none" stroke="#74b4ff" opacity={.11+i*.022} strokeWidth=".7"/>)}
            <circle cx="150" cy="42" r="10" fill="#408bff" opacity=".24"/><circle cx="150" cy="42" r="3" fill="white"/>
          </svg>
          {options && <nav className="note-switch" aria-label="Task advice">
            <button onClick={()=>setActive("")} aria-pressed={view==="check"}>Quality check</button>
            <button onClick={()=>setActive(query)} aria-pressed={view==="prompt"}>Starter prompt</button>
          </nav>}
          <div hidden={view!=="check"}>
            <h2>How to judge the result</h2>
            <p>{guide.check}</p>
          </div>
          {options && <div hidden={view!=="prompt"}>
            <h2>Make it yours</h2>
            <p>Replace the highlighted text before copying. Edits stay on this page.</p>
            <ul className="starter"><PromptCard source={options} key={query}/></ul>
          </div>}
        </aside>}
        </div>
        <div className="v2-ctapanel v2-panel">
          <i className="v2-cb v2-cb-tl" /><i className="v2-cb v2-cb-tr" /><i className="v2-cb v2-cb-bl" /><i className="v2-cb v2-cb-br" />
          <p>Explore the full directory</p>
          <button onClick={() => router.push("/tools")} className="v2-ctabtn" style={{ border: 0, cursor: "pointer" }}>
            Browse all tools
          </button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export default function RecommendPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-[#1877F2] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="mono text-[11px] tracking-[0.18em] uppercase text-[#93a4c3]">Running match engine…</p>
          </div>
        </div>
      }
    >
      <RecommendResults />
    </Suspense>
  );
}
