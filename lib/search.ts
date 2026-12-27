import { findGuide } from "./taskGuides";
// ─────────────────────────────────────────────────────────────────────────────
// Intent-aware search. Goes beyond substring matching by mapping natural-language
// wording (synonyms, intents, capabilities, use-cases) onto the tag taxonomy, then
// ranking tools by a blend of name match, tag overlap, and description hits.
//
// Examples that now resolve correctly:
//   "photo editor"               → image-generation / image-editing
//   "free chatgpt alternative"   → chat-assistant + free-tier
//   "make a voiceover"           → audio
//   "summarize a pdf"            → summarization
//   "turn text into video"       → video
// ─────────────────────────────────────────────────────────────────────────────

import { TAGGED_TOOLS, tagsForTool, type TaggedTool } from "./tags";

// Phrase → tag ids. Phrases are matched on word boundaries, so
// multi-word intents ("text to speech") work. Order doesn't matter; all matches apply.
const SYNONYMS: Array<[string[], string[]]> = [
  [["photo", "picture", "art", "artwork", "drawing", "illustration", "logo", "image", "generate image", "ai art"], ["image-generation"]],
  [["photo editor", "image editor", "edit photo", "edit image", "upscale", "remove background", "retouch", "enhance image"], ["image-editing"]],
  [["write", "writing", "essay", "blog", "article", "copy", "content", "draft", "email", "letter"], ["writing"]],
  [["code", "coding", "program", "developer", "build app", "website", "app", "debug", "function"], ["coding"]],
  [["video", "youtube", "reel", "tiktok", "film", "movie", "clip", "make a video"], ["video"]],
  [["voice", "voiceover", "voice over", "speech", "text to speech", "tts", "narration", "audiobook", "podcast"], ["audio"]],
  [["music", "song", "soundtrack", "beat", "compose"], ["audio"]],
  [["research", "find information", "answers", "search", "cite", "sources", "scholar"], ["research"]],
  [["summarize", "summary", "tldr", "condense", "shorten"], ["summarization"]],
  [["translate", "translation", "language"], ["translation"]],
  [["transcribe", "transcription", "subtitles", "captions", "speech to text"], ["transcription"]],
  [["presentation", "slides", "deck", "pitch", "powerpoint", "keynote"], ["presentations"]],
  [["marketing", "ads", "advertising", "advertise", "seo", "social media", "campaign"], ["marketing"]],
  [["analytics", "data", "dashboard", "insights", "metrics", "chart"], ["analytics"]],
  [["productivity", "notes", "organize", "meeting", "calendar", "automate task"], ["productivity"]],
  [["customer support", "support", "helpdesk", "chatbot for", "service"], ["support"]],
  [["resume", "cv", "hiring", "recruit", "interview", "job"], ["hr"]],
  [["finance", "invoice", "expense", "accounting", "budget", "tax"], ["finance"]],
  [["design", "graphic", "mockup", "brand", "ui ", "ux"], ["design"]],
  [["chatbot", "assistant", "chat", "talk to", "conversation", "agent", "copilot"], ["chat-assistant"]],
  [["automate", "automation", "no-code", "no code", "workflow"], ["automation"]],
  [["free", "no cost", "without paying", "budget"], ["free-tier"]],
  [["open source", "open-source", "self-host"], ["open-source"]],
  [["api", "integrate", "developer access"], ["api"]],
  [["extension", "chrome", "browser"], ["browser-extension"]],
];

const STOP = new Set(["the", "a", "an", "for", "to", "of", "and", "or", "my", "me", "i", "with", "best", "ai", "tool", "tools", "how", "do", "use", "using", "want", "need", "can", "that", "is", "in", "on", "what", "which", "good", "create", "make", "get"]);

function tokenize(q: string): string[] {
  return q.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));
}

/** Expand a free-text query into the set of tag ids it implies. */
export function intentTags(query: string): string[] {
  const q = " " + query.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
  const tags = new Set<string>();
  for (const [phrases, ids] of SYNONYMS) {
    if (phrases.some(p => q.includes(" " + p.trim().replace(/-/g," ") + " "))) {
      ids.forEach(id => tags.add(id));
    }
  }
  if (/\bphotos?\b|\bimages?\b|\bpictures?\b/.test(q)) {
    tags.add("image-generation");
    if (/\b(edit|editing|enhance|enhancing|retouch|remove|fix|restore)\b/.test(q)) tags.add("image-editing");
  }
  if (/\b(apps|websites|scripts? in python|javascript|python)\b/.test(q)) tags.add("coding");
  if (/\b(videos|movies|clips)\b/.test(q)) tags.add("video");
  if (/\b(articles|emails|essays|scripts?)\b/.test(q) && !tags.has("coding")) tags.add("writing");
  if (/\b(grammar|proofread|newsletter|paragraph|story|rewrite|blogging|stories)\b/.test(q)) tags.add("writing");
  if (/\b(bugs?|programming|software|html|css|repository)\b/.test(q)) tags.add("coding");
  if (/\b(portrait|banner|poster|illustrations?|icons?)\b/.test(q)) tags.add("image-generation");
  if (/\b(scheduler?|deadlines?|tasks?|reminders?)\b/.test(q)) tags.add("productivity");
  if (/\b(evidence|citations?|papers?|literature review|fact check)\b/.test(q)) tags.add("research");
  if (/\b(help desk|faq bot|live chat)\b/.test(q)) tags.add("support");
  if (/\b(dataset|statistics|graphs?|forecast)\b/.test(q)) tags.add("analytics");
  return Array.from(tags);
}

export type SearchResult = TaggedTool & { score: number; reason?: string };

/**
 * Rank tools for a query. Combines:
 *  - exact / prefix / substring name match (highest)
 *  - intent-tag overlap (synonym & capability aware)
 *  - description token hits (fallback recall)
 */
export function searchTools(query: string, limit = 8): SearchResult[] {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  const exact = TAGGED_TOOLS.find(t=>t.name.toLowerCase()===term);
  if (exact) return [{...exact,score:120}].slice(0,limit);
  const free = /\b(free|no cost|without paying)\b/.test(term.replace(/\b(royalty|copyright|watermark|ad)[ -]free\b/g,""));
  const open = /\bopen[ -]source\b/.test(term);
  const alternative = /\b(alternatives?|instead of|similar to|replace|like)\b/.test(term);
  const available = TAGGED_TOOLS.filter(t=>
    (!free || t.pricing!=="Paid") && (!open || t.tags.includes("open-source")));
  const normalize = (s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const parts = term.replace(/^compare\s+/,"").split(/\s+(?:vs\.?|versus|and|or|with)\s+/);
  if(parts.length===2){
    const pair=parts.map(v=>available.find(t=>normalize(t.name)===normalize(v)));
    if(pair[0] && pair[1] && pair[0]!==pair[1])
      return [{...pair[0],score:100},{...pair[1],score:100}].slice(0,limit);
  }
  const words = " "+normalize(term)+" ";
  const target = alternative ? TAGGED_TOOLS.filter(t=>words.includes(" "+normalize(t.name)+" "))
    .sort((a,b)=>b.name.length-a.name.length)[0] : undefined;
  const guide = findGuide(term);
  if (guide) {
    const picks=guide.picks.flatMap(([name,reason],index)=>{
      const tool=available.find(t=>t.name===name && t!==target);
      return tool ? [{...tool,reason,score:100-index}] : [];
    });
    if(picks.length || !target) return picks.slice(0,limit);
  }
  if (target) {
    const capabilities=target.tags.filter(t=>t!=="free-tier" && t!=="api");
    return available.filter(t=>t!==target && t.category===target.category)
      .map(t=>({...t,score:1+capabilities.filter(id=>t.tags.includes(id)).length}))
      .sort((a,b)=>b.score-a.score || a.name.localeCompare(b.name)).slice(0,limit);
  }
  const tokens = tokenize(term).filter(t=>!["free","alternatives","alternative","without","paying","cost"].includes(t));
  const wantTags = intentTags(term).filter(t=>t!=="free-tier" && t!=="open-source");
  const onlyFilter = /^(free|free tools|free ai tools|open[ -]source( ai)?( tools)?)$/.test(term);

  const photoEdit = wantTags.includes("image-editing");
  const appBuild = /\b(build|make|create|develop)\b.*\b(apps?|websites?)\b/.test(term);
  const scored = available.map((t) => {
    const name = t.name.toLowerCase();
    const desc = t.description.toLowerCase();
    let score = onlyFilter ? 1 : 0;

    if (name === term) score += 120;
    else if (name.startsWith(term)) score += 70;
    else if (name.includes(term)) score += 50;

    // intent-tag overlap — the core of "find it even if wording differs"
    const tags = t.tags;
    for (const wt of wantTags) if (tags.includes(wt)) score += 18;

    if (photoEdit) {
      // Other categories also use the word "editor", including text and code editors.
      const visual = ["Design", "Image Generation"].includes(t.category);
      const edits = tags.includes("image-editing") || /remove.*background/.test(desc);
      if (!visual || !edits) return { ...t, score: 0 };
      score += 20;
      if (/\b(image|photo) editing\b/.test(desc)) score += 44;
      if (/background/.test(term) && /remove.*background/.test(desc)) score += 66;
    }
    if (appBuild && t.category === "Coding" && /app builder|build.*app|app.*build/.test(desc)) score += 43;
    // raw token recall across name + description
    for (const tok of tokens) {
      if (name.includes(tok)) score += 10;
      else if (desc.includes(tok)) score += 4;
    }

    // gentle boost for featured tools on otherwise-equal matches
    if (score > 0 && t.isFeatured) score += 2;

    return { ...t, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

  return scored.slice(0, limit);
}

export { tagsForTool };
