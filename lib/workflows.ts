// ─────────────────────────────────────────────────────────────────────────────
// AI WORKFLOWS — the core differentiator.
//
// Competitors list isolated tools. We teach complete, multi-tool workflows that
// take a real-world goal from start to finish (Research → Writing → Images →
// Voice → Video → Publishing). Each step names a real tool in our directory plus
// alternatives, and explains exactly what to do.
//
// Tool names MUST match entries in lib/tools.ts so profile links resolve.
// ─────────────────────────────────────────────────────────────────────────────

import { slugify } from "./tools";

export type WorkflowStep = {
  phase: string;
  icon: string;
  tool: string;       // primary tool (matches a tool name in the directory)
  alts?: string[];    // alternative tools for this step
  what: string;       // the job to be done in this phase
  how: string;        // concrete, plain-English instruction
};

export type Workflow = {
  slug: string;
  title: string;
  tagline: string;
  outcome: string;
  example: { request: string; result: string; check: string };
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  time: string;
  icon: string;
  steps: WorkflowStep[];
};

export const WORKFLOWS: Workflow[] = [
  {
    slug: "write-and-publish-a-blog-post",
    title: "Write & Publish a Blog Post",
    tagline: "Answer one reader question with a short article and a source for each factual claim.",
    outcome: "A published article with a clear answer, a useful visual and links readers can verify.",
    example: {"request": "Use only this venue notice. Doors open at 6, the talk starts at 7 and seating is first come, first served. Answer “When should I get there?” in two sentences.", "result": "Doors open at 6 for the 7 o’clock talk. Arrive when doors open for the widest choice of seats.", "check": "Would a reader mistake your advice for a guarantee? The notice promises no reserved seats."},
    difficulty: "Beginner",
    time: "1 to 2 hours",
    icon: "📝",
    steps: [
      { phase: "Research", icon: "🔍", tool: "Perplexity", alts: ["Claude"],
        what: "Build a source record.",
        how: "Write down the question a reader would type. Open each original source, record its date and copy the passage that supports your answer into private notes." },
      { phase: "Draft", icon: "✍️", tool: "ChatGPT", alts: ["Claude", "Jasper"],
        what: "Lead with the answer.",
        how: "Give the writer your verified notes and ask for a two-sentence answer followed by supporting evidence. Mark gaps for reporting and look up any missing facts." },
      { phase: "Polish", icon: "🎯", tool: "Grammarly", alts: ["Quillbot"],
        what: "Read the draft against the evidence.",
        how: "Compare dates, units and names with the originals. Keep qualifiers such as “up to” when editing for brevity. Read the first paragraph aloud." },
      { phase: "Images", icon: "🎨", tool: "ChatGPT Images", alts: ["Midjourney", "Leonardo.ai"],
        what: "Show the tricky part.",
        how: "Pick the step readers could misunderstand. Use a labeled illustration for a concept or a current screenshot for an interface. Write alt text that explains what matters." },
      { phase: "Optimize", icon: "📈", tool: "Surfer SEO", alts: ["ChatGPT"],
        what: "Publish and inspect the result.",
        how: "Use the reader’s question in the title if it fits naturally. Preview the post on a phone, publish when ready and open every citation on the live page." },
    ],
  },
  {
    slug: "create-a-faceless-youtube-video",
    title: "Create a Faceless YouTube Video",
    tagline: "Plan a narrated video around one question and one visual demonstration.",
    outcome: "A captioned video with a checked soundtrack and a thumbnail that matches the opening shot.",
    example: {"request": "Storyboard a 15-second video showing how to tell two identical keys apart. Use three shots, no faces and one removable colored ring.", "result": "Show both keys on the same hook. Slide the ring onto the shed key. Mix the keys, then pick out the marked one.", "check": "Watch it muted. Can someone identify the shed key without hearing the narration?"},
    difficulty: "Intermediate",
    time: "2 to 4 hours",
    icon: "🎬",
    steps: [
      { phase: "Script", icon: "✍️", tool: "ChatGPT", alts: ["Claude"],
        what: "Write for the first shot.",
        how: "Show the problem in the opening frame. Use one line of narration per action and time a read-through before planning the shots." },
      { phase: "Voiceover", icon: "🎙️", tool: "ElevenLabs", alts: [],
        what: "Record a short voice test.",
        how: "Use a voice you have permission to use. Test unusual words, pause at scene changes and listen on phone speakers before rendering the full script." },
      { phase: "Visuals", icon: "🖼️", tool: "Midjourney", alts: ["Leonardo.ai", "ChatGPT Images"],
        what: "Keep each object recognizable.",
        how: "Save a reference frame for each recurring object. Compare neighboring frames for changes in position, color or quantity that would confuse the viewer." },
      { phase: "Assemble", icon: "🎞️", tool: "Runway", alts: ["CapCut AI"],
        what: "Cut to the action.",
        how: "Put narration on the timeline first. Align each visual change with the matching phrase and leave the result on screen long enough to see it." },
      { phase: "Caption & finish", icon: "💬", tool: "Descript", alts: ["CapCut AI"],
        what: "Review a private export.",
        how: "Correct caption timing and names. Check media permissions and platform disclosure requirements. Preview the thumbnail and captions on a phone before publishing." },
    ],
  },
  {
    slug: "produce-a-podcast-episode",
    title: "Produce a Podcast Episode",
    tagline: "Turn one interview question into a recorded conversation with a searchable transcript.",
    outcome: "An edited episode with chapter markers, source links and a transcript checked against the final audio.",
    example: {"request": "Write a follow-up to “We stopped opening on Mondays.” Ask about evidence without assuming the change helped.", "result": "What changed in your weekly sales after you closed on Mondays, and what else changed around that time?", "check": "A neutral question lets the guest report a loss, a gain or no change at all."},
    difficulty: "Intermediate",
    time: "2 to 3 hours",
    icon: "🎙️",
    steps: [
      { phase: "Research", icon: "🔍", tool: "Perplexity", alts: ["Claude"],
        what: "Check the premise.",
        how: "Read the guest’s own account. Mark what they said directly, what others inferred and which point you want to clarify on tape." },
      { phase: "Script & outline", icon: "✍️", tool: "ChatGPT", alts: ["Claude"],
        what: "Prepare a flexible outline.",
        how: "Write an opening question, one request for a concrete example and one follow-up about exceptions. Get agreement on recording and publication, then record a sound check and the interview." },
      { phase: "Edit", icon: "🎞️", tool: "Descript", alts: [],
        what: "Listen across every cut.",
        how: "Remove a false start in the transcript, then play the surrounding audio. Restore any pause or qualification whose removal changes the speaker’s meaning." },
      { phase: "Music", icon: "🎵", tool: "Mubert", alts: ["Suno"],
        what: "Decide whether the opening needs music.",
        how: "For a musical opening, confirm permission for your distribution channels and save the terms. Compare it with a voice-only opening at the same listening volume." },
      { phase: "Show notes & transcript", icon: "📄", tool: "Claude", alts: ["Otter.ai"],
        what: "Timestamp the final mix.",
        how: "Build chapters after all edits. Jump to each timestamp, check names with the guest and link the original sources for claims discussed in the episode." },
    ],
  },
  {
    slug: "run-a-social-media-campaign",
    title: "Run a Social Media Campaign",
    tagline: "Turn one campaign goal into a week of posts with a measurable response.",
    outcome: "A schedule of approved posts, creative variants and a plan for comparing results.",
    example: {"request": "Write two openings for a free Saturday repair clinic. People must book a slot and bring their broken lamp. Change only the first sentence.", "result": "A. Lamp stopped working? B. Learn the basics of lamp repair. Both continue with “Book a free slot for Saturday and bring your lamp.”", "check": "Use the same audience, image and booking page. Compare completed bookings per visit and record the number of visits."},
    difficulty: "Beginner",
    time: "1 to 3 hours",
    icon: "📣",
    steps: [
      { phase: "Research", icon: "🔍", tool: "Perplexity", alts: ["ChatGPT"],
        what: "Find the recurring question.",
        how: "Group a sample of public comments by the obstacle each person describes. Choose one obstacle and one action you can measure." },
      { phase: "Copy", icon: "✍️", tool: "Jasper", alts: ["Copy.ai", "ChatGPT"],
        what: "Draft a pair of openings.",
        how: "Write a direct question and a statement for the same offer. Keep the details and destination identical so you can interpret any difference." },
      { phase: "Visuals", icon: "🎨", tool: "Canva AI", alts: ["Adobe Firefly"],
        what: "Design for the smallest screen.",
        how: "Check the image at feed size. Keep the date legible and repeat critical information in the caption and accessible description." },
      { phase: "Ads", icon: "📊", tool: "AdCreative.ai", alts: [],
        what: "Plan a controlled comparison.",
        how: "Keep placement, audience and budget comparable. Pick the outcome and test period in advance. Small differences in tiny samples are inconclusive." },
      { phase: "Schedule", icon: "📅", tool: "Buffer", alts: [],
        what: "Review the queue.",
        how: "Check time zones, links and booking availability. Save as drafts until approved. Record the result for each version after the same interval." },
    ],
  },
  {
    slug: "build-a-web-app-without-a-team",
    title: "Build a Web App Without a Team",
    tagline: "Build one feature locally and test the cases most likely to break it.",
    outcome: "A working prototype with a short checklist for verifying the next change.",
    example: {"request": "Build a local reading list. Add a title, reject blank titles and keep the list after a reload. Store it in this browser only.", "result": "Adding “Orbit” creates one row. Submitting three spaces shows an inline error. Reloading keeps the original row.", "check": "Check with the keyboard and a narrow screen. Opening a separate browser profile should show a fresh list."},
    difficulty: "Advanced",
    time: "A weekend",
    icon: "💻",
    steps: [
      { phase: "Plan", icon: "🧭", tool: "Claude", alts: ["ChatGPT"],
        what: "Write acceptance tests first.",
        how: "Describe a successful action, a bad input and what should happen after a reload. Decide which information belongs on the device." },
      { phase: "Generate", icon: "⚡", tool: "Bolt.new", alts: [],
        what: "Build the shortest working path.",
        how: "Use sample data and ask for one form and one result view. Review dependencies and run the project locally before adding accounts or external services." },
      { phase: "Refine", icon: "⌨️", tool: "Cursor", alts: [],
        what: "Reproduce one failure at a time.",
        how: "Save a working revision. Give the editor the failing steps, expected behavior and observed result. Inspect the change and rerun every original test." },
      { phase: "Assets", icon: "🎨", tool: "Canva AI", alts: ["ChatGPT Images"],
        what: "Check the interface without its artwork.",
        how: "Use a readable text label for each action. Add icons only where they help recognition. Verify empty states, errors and keyboard focus at phone width." },
    ],
  },
  {
    slug: "create-a-pitch-deck",
    title: "Create an Investor Pitch Deck",
    tagline: "Build a short pitch around claims you can defend in a meeting.",
    outcome: "A presentation with a specific ask, traceable figures and visible assumptions.",
    example: {"request": "Write one slide title from these fictional results. Of 40 invited teams, 12 started a pilot and 3 paid. Keep both denominators clear.", "result": "Three of 12 pilot teams paid after 40 teams were invited.", "check": "Three out of 12 is 25% of pilots. Three out of 40 is 7.5% of invitations. A slide labeled simply “25% conversion” hides that distinction."},
    difficulty: "Beginner",
    time: "1 to 2 hours",
    icon: "🖥️",
    steps: [
      { phase: "Research", icon: "🔍", tool: "Perplexity", alts: ["ChatGPT"],
        what: "Separate evidence from estimates.",
        how: "For each number, record the date, source and population. Label projections and keep the arithmetic behind them in speaker notes." },
      { phase: "Narrative", icon: "✍️", tool: "Claude", alts: ["ChatGPT"],
        what: "Write the argument in headlines.",
        how: "Read just the slide titles in order. They should explain the customer problem, your evidence, the proposed solution and the milestone the funding would support." },
      { phase: "Build deck", icon: "📊", tool: "Gamma", alts: [],
        what: "Give each slide one job.",
        how: "Use one claim and one supporting exhibit per slide. Check the exported file for missing fonts, clipped text and altered figures." },
      { phase: "Visuals", icon: "🎨", tool: "Canva AI", alts: ["Adobe Firefly"],
        what: "Choose the right visual.",
        how: "Use a labeled chart for measured results and a diagram for a proposed process. Recalculate each percentage and check the units before sharing." },
    ],
  },
  {
    slug: "land-a-job-with-ai",
    title: "Prepare a Job Application",
    tagline: "Match a job posting to work you can describe and defend in an interview.",
    outcome: "A tailored resume, a short cover letter and a set of interview examples grounded in your experience.",
    example: {"request": "The job calls for scheduling. Rewrite “helped the office” using only these facts. I booked appointments for two managers and called clients when times changed.", "result": "Scheduled appointments for two managers and notified clients of changes.", "check": "Can you explain each detail in an interview? Leave out software names and performance figures you cannot verify."},
    difficulty: "Beginner",
    time: "2 to 3 hours",
    icon: "💼",
    steps: [
      { phase: "Research", icon: "🔍", tool: "Perplexity", alts: ["Claude"],
        what: "Identify the actual requirements.",
        how: "Save the employer’s posting. Separate required skills from preferences and link each to a real example. Flag anything you still need to learn." },
      { phase: "Tailor Resume", icon: "📝", tool: "ChatGPT", alts: ["Claude"],
        what: "Rewrite one bullet at a time.",
        how: "Remove contact details before sharing a draft with a tool. Supply your original bullet and the relevant job requirement. Ask for an action, scope and verified outcome where available." },
      { phase: "Design", icon: "🎨", tool: "Canva AI", alts: ["Gamma"],
        what: "Check the reading order.",
        how: "Use standard section headings and a simple layout. Copy the exported text into a blank document and verify that dates still sit beside the correct jobs." },
      { phase: "Cover Letter", icon: "✉️", tool: "Claude", alts: ["ChatGPT"],
        what: "Explain why this role fits.",
        how: "Choose one responsibility and describe a time you handled something similar. End with one concrete reason you want the role at this employer." },
      { phase: "Polish", icon: "🎯", tool: "Grammarly", alts: ["Quillbot"],
        what: "Compare the documents.",
        how: "Cross-check job titles and dates with your records. Confirm the company name, requested file format and attachment before sending." },
      { phase: "Interview Prep", icon: "🎙️", tool: "Otter.ai", alts: ["ChatGPT"],
        what: "Practice one answer aloud.",
        how: "Record a response about a decision you made. Read the transcript and mark the point where you explain your own action and the result. Try again if either is unclear." },
    ],
  },
  {
    slug: "repurpose-long-form-content-into-social-posts",
    title: "Repurpose Long-Form Content into Social Posts",
    tagline: "Turn a recording into short posts while preserving the speaker’s meaning.",
    outcome: "A short article and a set of posts linked to the original recording.",
    example: {"request": "Turn this interview excerpt into a social post. “We tried shorter meetings for two weeks. People liked them, but we didn’t measure productivity.”", "result": "Our team liked shorter meetings during a two-week trial. We still don’t know whether they changed productivity.", "check": "The team never measured productivity. Check that the headline and graphic preserve the same uncertainty."},
    difficulty: "Beginner",
    time: "1 to 2 hours",
    icon: "♻️",
    steps: [
      { phase: "Transcribe", icon: "🎙️", tool: "Otter.ai", alts: [],
        what: "Verify the transcript.",
        how: "Use a recording you have permission to reuse. Check names and numbers against the audio, then mark the start and end of each useful passage." },
      { phase: "Extract & Write", icon: "✍️", tool: "ChatGPT", alts: ["Claude"],
        what: "Choose a complete idea.",
        how: "Read the lines before and after each candidate. Build a short article around one claim, its supporting example and the speaker’s caveat." },
      { phase: "Social Posts", icon: "📱", tool: "Lately AI", alts: ["Predis.ai"],
        what: "Adapt the format.",
        how: "Write a question for discussion and a separate practical takeaway. Link each draft back to a timestamp. Use quotation marks only for words you verified." },
      { phase: "Graphics", icon: "🎨", tool: "Canva AI", alts: [],
        what: "Check the graphic in isolation.",
        how: "Read the image without its caption. If a claim sounds stronger there, restore the missing qualification or choose a different excerpt." },
    ],
  },
  {
    slug: "build-a-brand-identity-with-ai",
    title: "Build a Brand Identity with AI",
    tagline: "Define a recognizable visual style and a voice that holds up in everyday use.",
    outcome: "A small brand guide with logo variants, color values, sample copy and usage notes.",
    example: {"request": "Give a neighborhood watch repair shop a calm voice. Rewrite “Experience unparalleled service” with just one verified fact. The shop provides a written estimate before repairs.", "result": "You’ll get a written estimate before we start work on your watch.", "check": "Can a customer tell what happens next? Remove any implied promise about speed, cost or warranty unless the shop confirms it."},
    difficulty: "Beginner",
    time: "2 to 3 hours",
    icon: "🎨",
    steps: [
      { phase: "Explore", icon: "🖼️", tool: "Midjourney", alts: ["Ideogram"],
        what: "Compare two directions.",
        how: "Describe the audience and where they will see the identity. Try two distinct visual approaches on the same storefront sign and phone screen." },
      { phase: "Logo & Colors", icon: "✨", tool: "Canva AI", alts: [],
        what: "Test a small mark.",
        how: "Check the silhouette at browser-tab size and in one color. Save the color values and check text contrast against every background you expect to use." },
      { phase: "Brand Voice", icon: "🗣️", tool: "ChatGPT", alts: ["Claude"],
        what: "Write a voice sample.",
        how: "Draft a welcome, a delay notice and an error message. Identify the wording choices that still sound like the same business in all three situations." },
      { phase: "Assets", icon: "📐", tool: "Adobe Firefly", alts: ["Leonardo.ai"],
        what: "Document reuse.",
        how: "Export the variants with clear filenames. Record fonts, licenses and usage restrictions. Check for lookalike marks and obtain appropriate clearance before launch." },
    ],
  },
  {
    slug: "study-for-an-exam-with-ai",
    title: "Study for an Exam with AI",
    tagline: "Find gaps in your recall and test them again with unfamiliar questions.",
    outcome: "A study plan tied to the syllabus, an error log and a set of fresh practice questions.",
    example: {"request": "Quiz me on the median using 2, 3, 4 and 15. Wait for my answer, then explain the most likely mistake.", "result": "The middle values are 3 and 4. Their average is 3.5. An answer of 6 is the mean of all four values.", "check": "Try 1, 5, 7 and 27 without looking back. The median is 6 and the mean is 10. Explain why they differ."},
    difficulty: "Beginner",
    time: "Ongoing, ~1 hour to set up",
    icon: "📚",
    steps: [
      { phase: "Scope It Out", icon: "🔍", tool: "Perplexity", alts: ["ChatGPT"],
        what: "Start with the official outline.",
        how: "Check the current exam guide or syllabus. Map every practice question to an objective and flag topics missing from your notes." },
      { phase: "Learn", icon: "💡", tool: "Claude", alts: ["ChatGPT"],
        what: "Explain the hard part from memory.",
        how: "Close your notes and explain one concept. Ask for the first gap in your explanation, then verify the correction against the assigned source." },
      { phase: "Digitize Notes", icon: "🎙️", tool: "Otter.ai", alts: [],
        what: "Capture the correction.",
        how: "Record your own brief explanation or use permitted notes. Check the transcript for technical terms and write down the mistaken rule beside the corrected one." },
      { phase: "Organize & Quiz", icon: "🗂️", tool: "Notion AI", alts: ["ChatGPT"],
        what: "Retest on a new example.",
        how: "Hide the answers. Mix old errors with unseen problems and record your reasoning before revealing the key. Revisit a miss tomorrow and again later in the week." },
    ],
  },
];

export const workflowBySlug = (slug: string) => WORKFLOWS.find((w) => w.slug === slug);

/** Every tool name referenced anywhere in the workflows (primary + alts). */
export function toolsInWorkflow(w: Workflow): string[] {
  const set = new Set<string>();
  for (const s of w.steps) { set.add(s.tool); (s.alts ?? []).forEach((a) => set.add(a)); }
  return Array.from(set);
}

/** Workflows that feature a given tool (for "used in these workflows" on tool pages). */
export function workflowsUsingTool(toolName: string): Workflow[] {
  return WORKFLOWS.filter((w) => w.steps.some((s) => s.tool === toolName || (s.alts ?? []).includes(toolName)));
}

export { slugify };
