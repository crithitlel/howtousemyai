"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { TOOLS as ALL_TOOLS, slugify, type Tool } from "@/lib/tools";
import { searchTools, intentTags } from "@/lib/search";
import { getToolUrl } from "@/lib/affiliates";

// Step-by-step detail data for top tools
const TOOL_DETAILS: Record<string,{bestFor:string;steps:string[]}> = {
  "ChatGPT": {
    "bestFor": "Blog posts and long-form articles, Email drafting and proofreading, Brainstorming and ideation",
    "steps": [
      "Open chatgpt.com. Remove confidential information from your notes.",
      "Paste the notes and ask for a handoff with a named owner and deadline for each task.",
      "Check every owner and date. Ask it to mark missing details as unknown."
    ]
  },
  "Claude": {
    "bestFor": "Long documents and reports, Nuanced, careful writing, Complex reasoning tasks",
    "steps": [
      "Visit claude.ai and sign in with Google or email.",
      "Paste your outline or context and describe your tone and audience.",
      "Use follow-up messages to refine individual sections."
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

// Normalize lib/tools.ts category names to engine category keys
function normCat(cat: string): string {
  const map: Record<string, string> = {
    "Writing": "writing", "Image Generation": "image", "Images": "image", "Design": "image",
    "Coding": "coding", "Video": "video", "Music": "music",
    "Research": "research", "Productivity": "productivity",
    "Marketing": "seo", "Analytics": "data",
    "Presentations": "presentations", "Support": "support",
    "HR": "hr", "HR & Recruiting": "hr", "Customer Support": "support", "Finance": "finance",
  };
  return map[cat] ?? cat.toLowerCase();
}

// ---- Recommendation engine ----

function normalize(s: string): string {
  return s.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
}

function stem(word: string): string {
  return word
    .replace(/ing$/, "").replace(/ings$/, "").replace(/tion$/, "")
    .replace(/tions$/, "").replace(/ers?$/, "").replace(/ies$/, "y").replace(/s$/, "");
}

function tokenize(s: string): string[] {
  return normalize(s).split(" ").filter(Boolean).map(stem);
}

const ACTION_INTENT_MAP: Array<{ actions: string[]; categories: string[]; weight: number }> = [
  { actions: ["write", "draft", "writ", "proofread", "edit", "rewrite", "rewrit"], categories: ["writing"], weight: 2 },
  { actions: ["draw", "design", "generat", "creat", "paint", "illustrat", "make"], categories: ["image"], weight: 1 },
  { actions: ["code", "program", "debug", "build", "develop", "fix", "script"], categories: ["coding"], weight: 2 },
  { actions: ["film", "record", "animat", "produc"], categories: ["video"], weight: 2 },
  { actions: ["compos", "generat", "creat", "make"], categories: ["music"], weight: 1 },
  { actions: ["research", "find", "summaris", "summariz", "translat", "analys", "analyz", "transcrib"], categories: ["research"], weight: 2 },
  { actions: ["present", "pitch", "creat", "build", "make"], categories: ["presentations"], weight: 1 },
  { actions: ["analys", "analyz", "visualis", "visualiz", "forecast", "predict", "chart"], categories: ["data"], weight: 2 },
  { actions: ["rank", "optimis", "optimiz", "market", "advertis", "promot"], categories: ["seo"], weight: 2 },
  { actions: ["schedul", "organis", "organiz", "plan", "manag"], categories: ["productivity"], weight: 2 },
  { actions: ["automat", "respond", "support"], categories: ["support"], weight: 2 },
];

const INTENT_MAP: Array<{ phrases: string[]; categories: string[]; weight: number }> = [
  { phrases: ["blog post", "blog article", "write a", "write an", "draft a", "draft an", "cover letter", "email", "essay", "proofread", "grammar check", "caption"], categories: ["writing"], weight: 3 },
  { phrases: ["logo", "icon", "banner", "poster", "illustration", "artwork", "generate image", "create image", "make image", "make a logo", "design a", "visual", "graphic design", "product photo", "hero image"], categories: ["image"], weight: 3 },
  { phrases: ["fix my code", "write code", "build an app", "build a website", "debug", "autocompletion", "boilerplate", "refactor", "write a script", "write a function"], categories: ["coding"], weight: 3 },
  { phrases: ["edit video", "edit a video", "make a video", "create a video", "youtube video", "tiktok video", "short video", "reels", "add captions", "add subtitles", "ai avatar", "talking head", "video voiceover"], categories: ["video"], weight: 3 },
  { phrases: ["podcast", "edit audio", "edit podcast", "record podcast", "transcribe audio", "transcribe podcast", "background music", "make a song", "write a song", "create music", "generate music", "jingle", "royalty free music", "royalty-free music", "soundtrack"], categories: ["music"], weight: 3 },
  { phrases: ["transcribe", "transcription", "meeting notes", "meeting transcript", "record meeting"], categories: ["research"], weight: 3 },
  { phrases: ["research", "find information", "literature review", "academic paper", "scientific evidence", "fact check", "summarize article", "summarise article"], categories: ["research"], weight: 3 },
  { phrases: ["presentation", "slide deck", "pitch deck", "powerpoint", "keynote", "slideshow", "investor deck"], categories: ["presentations"], weight: 3 },
  { phrases: ["analyze data", "analyse data", "upload dataset", "csv analysis", "excel analysis", "data chart", "data visualization", "predictive model", "forecast", "spreadsheet analysis"], categories: ["data"], weight: 3 },
  { phrases: ["seo", "rank on google", "ad creative", "facebook ad", "google ad", "content brief", "keyword research", "social media marketing"], categories: ["seo"], weight: 3 },
  { phrases: ["manage my calendar", "schedule tasks", "time management", "focus blocks", "to-do", "daily plan", "task manager"], categories: ["productivity"], weight: 3 },
  { phrases: ["customer support", "chatbot", "help desk", "helpdesk", "faq bot", "support agent", "live chat"], categories: ["support"], weight: 3 },
];

const CATEGORY_KEYWORDS: Array<{ keywords: string[]; categories: string[]; weight: number }> = [
  { keywords: ["blog", "article", "essay", "letter", "email", "resume", "cv", "story", "caption", "post", "copy", "content", "grammar", "paragraph", "newsletter", "report"], categories: ["writing"], weight: 2 },
  { keywords: ["image", "picture", "photo", "illustration", "art", "logo", "design", "graphic", "visual", "portrait", "background", "banner", "icon", "branding", "concept art"], categories: ["image"], weight: 2 },
  { keywords: ["code", "coding", "program", "programming", "bug", "script", "software", "app", "javascript", "python", "react", "api", "sql", "html", "css", "function", "repository"], categories: ["coding"], weight: 2 },
  { keywords: ["video", "film", "clip", "animation", "youtube", "reel", "tiktok", "short", "footage", "caption", "subtitle", "channel", "vlog", "creator"], categories: ["video"], weight: 2 },
  { keywords: ["music", "song", "audio", "sound", "melody", "beat", "track", "jingle", "instrumental", "lyric", "podcast", "episode", "recording", "voice", "voiceover"], categories: ["music"], weight: 2 },
  { keywords: ["research", "information", "fact", "study", "academic", "paper", "literature", "source", "citation", "evidence", "meeting", "transcript", "note"], categories: ["research"], weight: 2 },
  { keywords: ["presentation", "slide", "deck", "powerpoint", "keynote", "pitch", "slideshow", "investor"], categories: ["presentations"], weight: 2 },
  { keywords: ["data", "spreadsheet", "excel", "csv", "chart", "graph", "dashboard", "forecast", "statistic", "number", "metric", "dataset"], categories: ["data"], weight: 2 },
  { keywords: ["seo", "search engine", "ranking", "google", "keyword", "traffic", "marketing", "ad", "advertising", "campaign", "social media", "brand"], categories: ["seo"], weight: 2 },
  { keywords: ["customer", "support", "chatbot", "helpdesk", "service", "faq", "ticket"], categories: ["support"], weight: 2 },
  { keywords: ["productivity", "schedule", "calendar", "task", "plan", "habit", "deadline", "focus", "time"], categories: ["productivity"], weight: 2 },
];

function getRecommendations(query: string): Tool[] {
  // Respect capability filters instead of filling remaining slots with unrelated tools.
  if (intentTags(query).includes("image-editing")) return searchTools(query, 8);
  const lower = normalize(query);
  const tokens = tokenize(query).filter(t => t.length > 2 || t === "cv");
  const scores = new Map(searchTools(query, ALL_TOOLS.length).map(t => [t.name, t.score]));
  const categoryScores: Record<string, number> = {};

  function addScore(cats: string[], amount: number) {
    for (const cat of cats) categoryScores[cat] = (categoryScores[cat] ?? 0) + amount;
  }

  for (const rule of INTENT_MAP) {
    for (const phrase of rule.phrases) {
      if ((" "+lower+" ").includes(" "+normalize(phrase)+" ")) addScore(rule.categories, rule.weight);
    }
  }

  for (const rule of ACTION_INTENT_MAP) {
    const matched = rule.actions.filter((a) => tokens.some((t) => t === a || t.startsWith(a)));
    if (matched.length > 0) addScore(rule.categories, rule.weight * matched.length);
  }

  for (const rule of CATEGORY_KEYWORDS) {
    const stemmedKws = rule.keywords.map(stem);
    const matchCount = stemmedKws.filter((kw) => tokens.some((t) => t === kw || t.startsWith(kw) || kw.startsWith(t))).length;
    if (matchCount > 0) addScore(rule.categories, rule.weight * matchCount);
  }

  const toolScores = ALL_TOOLS.map((tool) => {
    const catScore = categoryScores[normCat(tool.category)] ?? 0;
    const toolText = normalize(`${tool.name} ${tool.description}`);
    const toolTokens = tokenize(`${tool.name} ${tool.description}`);

    let directBonus = (scores.get(tool.name) ?? 0) * .32;
    if (lower.length >= 3 && toolText.includes(lower)) directBonus += 5;

    const overlapCount = tokens.filter((t) =>
      t.length > 2 && toolTokens.some((tt) => tt.length > 2 && (tt === t || tt.startsWith(t) || t.startsWith(tt)))
    ).length;
    directBonus += overlapCount * 0.5;

    // Boost featured tools slightly
    if (tool.isFeatured && (catScore > 0 || directBonus > 0)) directBonus += 0.5;

    return { tool, score: catScore + directBonus };
  });

  toolScores.sort((a, b) => b.score - a.score);

  return toolScores.filter(entry => entry.score > 0).slice(0, 8).map(entry => entry.tool);
}

function RecommendResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") ?? "";
  const tools = getRecommendations(query);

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
          <h1 className="v2-pagetitle">{query ? "Your matches" : "Find an AI tool"}</h1>
          <form className="match-search" action="/recommend" role="search">
            <input name="q" type="search" aria-label="Describe your task" placeholder="What do you want to do?" defaultValue={query} required />
            <button>Search</button>
          </form>
          <p className="match-status">{tools.length ? `${tools.length} matches for “${query}”` : query ? "No matches yet. Try a broader task or browse all tools." : "Try a task like “edit a photo” or “build an app”."}</p>
        </div>

        <div className="v2-stack matches">
          {tools.map((tool, i) => {
            const details = TOOL_DETAILS[tool.name];
            const toolSlug = slugify(tool.name);
            const pillClass = `v2-pill v2-pill-${tool.pricing.toLowerCase()}`;
            return (
              <article key={tool.name} className="v2-panel v2-trow">
                <i className="v2-cb v2-cb-tl" /><i className="v2-cb v2-cb-tr" /><i className="v2-cb v2-cb-bl" /><i className="v2-cb v2-cb-br" />
                <span className="v2-trow-rank">{String(i + 1).padStart(2, "0")}</span>
                <div className="v2-trow-body">
                  <div className="v2-trow-head">
                    <Link className="v2-trow-name" href={`/tools/${toolSlug}`}>{tool.name}</Link>
                    {i === 0 && <span className="v2-toppick">TOP PICK</span>}
                    <span className={pillClass}>{tool.pricing}</span>
                    {tool.isNew && <span className="v2-pill v2-pill-paid">NEW</span>}
                  </div>
                  <p className="v2-trow-desc">{tool.description}</p>
                  {details && <details className="match-guide">
                    <summary>How to get started</summary>
                    <p>{details.bestFor}</p>
                    <ol>{details.steps.map(step => <li key={step}>{step}</li>)}</ol>
                  </details>}
                  <div className="match-links">
                    <Link href={`/tools/${toolSlug}`}>View guide →</Link>
                    <a href={getToolUrl(tool.name, tool.url)} target="_blank" rel="noopener noreferrer">Visit {tool.name} ↗︎</a>
                  </div>
                </div>
              </article>
            );
          })}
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
            <p className="mono text-[10px] tracking-[0.18em] uppercase text-[#93a4c3]">Running match engine…</p>
          </div>
        </div>
      }
    >
      <RecommendResults />
    </Suspense>
  );
}
