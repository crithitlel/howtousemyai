// Each shortlist is ordered for a particular job. Short lists are intentional.
export type TaskGuide = {
  match: RegExp;
  title: string;
  check: string;
  prompt?: string;
  picks: [string, string][];
};

const guides: TaskGuide[] = [
  {
    match: /\b(?:noise|echo|hiss|hum|wind)\b.*\b(?:voice|audio|speech|recording|podcast|mic|video)\b|\b(?:voice|audio|speech|recording|podcast|mic|video)\b.*\b(?:noise|echo|hiss|hum|wind)\b|\b(?:clean up|clean|denoise|enhance) (?:my |the )?(?:audio|recording|voice)\b/,
    title: "Clean up spoken audio",
    check: "Choose ten seconds with a quiet word, a breath and a pause. Compare the original and cleaned versions at the same volume. Back off the effect if the ends of words disappear.",
    picks: [["Descript","Try Studio Sound on a copy of the recording. It targets room echo and background noise around speech. Keep the original track in case the voice starts to sound metallic."]]
  },
  {
    match: /\b(?:thumbnails?|youtube covers?)\b/,
    title: "Design a thumbnail",
    prompt: "Suggest three thumbnail concepts for [VIDEO TOPIC]. Each needs one focal point, a clear silhouette and up to four words that add something to the title. Sketch the layout in words. Keep the lower right clear for the timestamp.",
    check: "Shrink it to the size of a phone search result. Cover the video title. Can someone tell what the video is about in two seconds?",
    picks: [["Canva AI","Start here if you have a still frame and need to arrange a headline around the subject. Keep the type on a separate layer."],["ChatGPT Images","Use this for an original background. Ask for negative space on the side where the headline will go."]]
  },
  {
    match: /\b(?:logos?|brand mark|wordmark)\b/,
    title: "Design a logo",
    prompt: "Sketch three black and white logo directions for [BRAND] in [INDUSTRY]. Use one recognizable shape per concept. Avoid gradients, mockups and fine lines. Show each mark on plain white at the same scale.",
    check: "Test the mark in one color at 24 pixels. If two shapes merge, simplify the silhouette before refining the colors.",
    picks: [["Canva AI","Start with editable type and simple shapes if you need variations for a profile picture and a wide header."],["Ideogram","Try several ways to combine lettering and an illustration. Check every letter and rebuild the final type in an editor."],["ChatGPT Images","Use a reference sketch to explore several silhouettes while keeping one distinctive feature."]]
  },
  {
    match: /\b(?:images?|photos?|pictures?|stills?)\b.*\b(?:to|into|as|a) (?:a |short )?(?:videos?|movies?|clips?)\b|\banimate (?:my |a |an |this |the )?(?:photo|image|picture|still)\b|\bvideo from (?:a |an |my )?(?:photo|image|picture)\b/,
    title: "Animate a still image",
    prompt: "Use the supplied image as the opening frame. Keep the camera still. Only [SUBJECT] moves, slowly [ACTION]. Preserve the lighting, proportions and background. End on a steady frame.",
    check: "Compare the first and last frames side by side. Check small details along the edges of the subject, especially hands, lettering and reflections.",
    picks: [["Adobe Firefly","Try a short shot from a single starting image. Specify one movement so you can see where the frame changes."],["Pika","Explore a stylized variation if the effect matters more than matching the source exactly."],["Kling AI","Try a second interpretation of the same motion brief and compare how the subject holds its shape."]]
  },
  {
    match: /\b(?:blog|article|script|post)\b.*\b(?:into|to) (?:a |an |short )?video\b/,
    title: "Turn writing into a video",
    check: "Play the rough cut without sound. Each visual should support a specific sentence. Replace any shot that suggests an event the article never described.",
    picks: [["Pictory","Start with the article if you need a sequence of scenes to edit."],["Synthesia","Choose a presenter format for an explanation or internal training script."]]
  },
  {
    match: /\b(?:edit|trim|cut|reframe|shorten|crop|editing)\b.*\b(?:video|videos|clips?|reels?|footage|tiktok)\b|\bvideo edit\w*\b/,
    title: "Edit a video",
    check: "Watch the first cut on a phone with the sound off. Check that the first caption makes sense alone and that interface buttons won’t cover the last line.",
    picks: [["CapCut AI","Use a timeline to trim clips, reframe a horizontal shot for a phone and position captions."],["Descript","For an interview or talking head, start with the transcript and cut repeated sentences before adjusting the timing."]]
  },
  {
    match: /\b(?:write|reply|send|draft|compose|proofread|rewrite|answer|respond|polish|improve)\b.*\b(?:emails?|e mail|message)\b|\bemail (?:writer|reply|draft)\b/,
    title: "Write an email",
    prompt: "Write to [READER] about [SUBJECT]. Open with the action I need and when. Use only the facts in [NOTES]. Keep it under 120 words. If a date or detail is missing, ask me instead of guessing. Include a short subject line.",
    check: "Read the subject line and first sentence alone. The recipient should know what you need, who owns it and when it’s due.",
    picks: [["Grammarly","If the message is mostly written, check tone and phrasing without losing the original structure."],["ChatGPT","Start here for a blank page. Give it the recipient, the facts and the decision you need."],["Claude","Use this for a delicate reply. Ask for two versions with different levels of firmness and compare the commitments each makes."]]
  },
  {
    match: /\b(?:scientific|academic|peer reviewed|studies|research papers?|literature review)\b/,
    title: "Find research papers",
    prompt: "Find primary studies on [QUESTION]. For each, give the title, publication year, study design, sample size, main result and a link I can verify. Separate observational findings from experimental evidence. Include one result that challenges the prevailing view if available.",
    check: "Open the original paper. Check who was studied, what was measured and whether the summary turns a correlation into a causal claim.",
    picks: [["Elicit","Compare methods and findings across a set of papers. Start with a narrow question and define what counts as relevant evidence."],["Consensus","Try a focused question to find studies that address it. Read the individual findings before drawing a conclusion."]]
  },
  {
    match: /\b(?:web research|research|fact check|verify a claim|find sources|with sources|citations)\b/,
    title: "Check a claim",
    prompt: "Investigate [CLAIM] as of [DATE]. Look for the original publication or dataset. Link to the exact supporting passage, note its date and flag any later correction. Separate what you verified from what remains uncertain.",
    check: "Open two citations. If both repeat the same press release, you have one source. Look for the original data or an independent account.",
    picks: [["Perplexity","Start here when you need to find public sources and open the pages behind an answer."],["Gemini Notebook","If you already have the documents, compare the passages that support or contradict the claim."]]
  },
  {
    match: /\b(?:generate|make|create|draw|design)\b.*\b(?:images?|pictures?|illustrations?|posters?)\b|\bimage generator\b/,
    title: "Create an image",
    prompt: "Create a [FORMAT] image of [SUBJECT] in [SETTING]. Put the subject on the left, with soft light from one side. Leave the right third uncluttered. No lettering or watermark.",
    check: "View the image at the final crop. Check edges, light direction and small objects before adding type or exporting.",
    picks: [["ChatGPT Images","Try this when you want to revise the composition through follow-up instructions."],["Ideogram","Choose this for an image built around a few words. Verify the spelling at full size."],["Midjourney","Explore different treatments of the same scene before choosing a visual direction."]]
  },
  {
    match: /\b(?:remove|erase|cut out|delete|replace|transparent)\b.*\b(?:backgrounds?|bg)\b|\bbackground (?:remov\w+|eraser)\b/,
    title: "Remove a background",
    check: "Place the cutout over black, then white. A pale fringe around hair or a missing shadow is much easier to spot this way.",
    picks: [
      ["Remove.bg", "Start here for a clean cutout when the subject is already well lit."],
      ["Clipdrop", "Choose this if you also need to remove a stray object or relight the subject."]
    ]
  },
  {
    match: /\b(?:transcrib\w*|transcription|transcripts?|speech to text|audio to text|subtitles?|(?:closed|video|add) captions?)\b/,
    title: "Transcribe a recording",
    check: "Try one minute with two speakers before processing the whole recording. Check names, numbers and the point where the speakers switch.",
    picks: [
      ["Descript", "Choose this for an interview or podcast you want to edit. You can cut a passage by editing its transcript."],
      ["Otter.ai", "Choose this for a discussion where you need a summary alongside the transcript."],
      ["Fireflies.ai", "Use this when the recording starts in a team meeting. Confirm everyone agrees to recording first."]
    ]
  },
  {
    match: /\b(?:voice ?overs?|text to speech|tts|narrat\w*|read aloud|audiobooks?)\b/,
    title: "Record a voiceover",
    check: "Test a line containing a name, a date and a pause. Listen without reading along. Spell out numbers that sound ambiguous.",
    picks: [["ElevenLabs", "Turn a finished script into spoken audio. Start with a single paragraph to set the pace before recording the rest."]]
  },
  {
    match: /\b(?:background music|soundtracks?|instrumentals?|music for)\b/,
    title: "Score a video or podcast",
    check: "Play the busiest eight seconds under dialogue at low volume. If consonants disappear, simplify the arrangement. Check usage rights before publishing.",
    picks: [["Beatoven.ai","Start with the scene and its length when you need music underneath a spoken track."],["AIVA","Try this for a more melodic cue that can carry a scene without dialogue."]]
  },
  {
    match: /\b(?:songs?|lyrics|music|jingles?)\b/,
    title: "Sketch a song",
    prompt: "Sketch an original [GENRE] song about [THEME]. Use a sparse verse with [INSTRUMENT] and a wider chorus. Keep a steady [TEMPO] pulse. End with a short instrumental phrase.",
    check: "Keep the same lyrics for two takes and change only the tempo. Listen for misplaced emphasis before committing to an arrangement.",
    picks: [["Suno","Start here for a sung demo with a verse and chorus. Give the brief a mood, tempo and vocal direction."],["Boomy","Try this when you want a musical starting point before deciding on words."]]
  },
  {
    match: /\b(?:slides?|presentation[s]?|powerpoint|pitch deck|slide deck)\b/,
    title: "Build a slide deck",
    prompt: "Turn [NOTES] into five slides for [AUDIENCE]. Each title should state one takeaway. Give each slide one visual idea and one supporting fact from the notes. End with the decision the audience needs to make.",
    check: "Read just the slide titles in sequence. If they don’t explain the argument, rewrite the titles before polishing the layout.",
    picks: [["SlidesAI","Start here if you already have notes and need a first pass at dividing them into slides."],["Beautiful.ai","Use this if you have the argument in place and need help arranging the content."],["MagicSlides","Choose this when the final deck needs to stay in Google Slides."]]
  },
  {
    match: /\b(?:meetings?|minutes of the meeting|action items|call notes)\b/,
    title: "Turn a meeting into notes",
    prompt: "From [REDACTED NOTES], list decisions, then tasks with owners and dates. Mark missing information as unassigned. Quote the exact wording of any disputed decision and leave it open.",
    check: "Check one decision against the conversation. If nobody accepted a task or set a date, leave that field open. Ask before recording.",
    picks: [["Granola","Choose this when you take your own notes and want to fill in details you missed."],["Otter.ai","Use this when people will need to revisit the wording behind a decision."],["ChatGPT","Already have written notes? Paste a redacted excerpt and ask for decisions, owners and unresolved questions."]]
  },
  {
    match: /\b(?:pdfs?|summari[sz]\w* (?:a |this |my |the )?(?:documents?|reports?|papers?))\b/,
    title: "Read a document",
    prompt: "Read [DOCUMENT] for someone deciding [DECISION]. List three findings, each with a short direct quote and section heading. Give one exception or limitation per finding. If the document is silent on a point, say so.",
    check: "Ask for one short quotation and a section heading for each conclusion. Find the passage yourself and read the sentence that follows it for exceptions.",
    picks: [["Gemini Notebook","Choose this when you need to trace an answer back to a specific passage across your sources."],["Claude","Try this for comparing two drafts and identifying changes in wording or scope."],["ChatGPT","Use this to turn a report into a short briefing for a particular reader. Specify the decision they need to make."]]
  },
  {
    match: /\b(?:resumes?|cv|cover letters?)\b/,
    title: "Tailor a job application",
    prompt: "Compare [JOB POSTING] with [REDACTED RÉSUMÉ]. For each requirement, quote supporting evidence from my résumé or mark it missing. Rewrite only the two bullets most relevant to the role. Keep all dates, titles and numbers accurate.",
    check: "Pick one requirement and underline the sentence that proves you meet it. Remove claims you couldn’t explain in an interview.",
    picks: [["Claude","Compare a redacted résumé with a job description. Ask which requirements lack evidence before rewriting anything."],["ChatGPT","Work through one bullet at a time. Ask for questions about your actual contribution before adding numbers or results."]]
  },
  {
    match: /\b(?:spreadsheet[s]?|csv|excel|analy[sz]e (?:my |the )?data)\b/,
    title: "Analyze a spreadsheet",
    prompt: "In [SHEET], compare [METRIC] across [GROUPS] for [PERIOD]. First report missing values and possible duplicates. Show the calculation, a table of results and one subtotal I can check by hand.",
    check: "Check the row count, one subtotal and the treatment of blank cells against the original sheet before relying on a chart.",
    picks: [["Julius AI","Start with a question about a single metric, such as which region changed most last quarter."],["Polymer","Choose this when colleagues need to explore the same data through an interactive dashboard."],["ChatGPT","Use this to investigate an unexpected total. Ask for the calculation and the rows it excluded."]]
  },
  {
    match: /\b(?:build|make|develop|create|prototype|design)\b.*\b(?:web ?apps?|apps?|websites?|landing pages?)\b|\b(?:app|website) builder\b/,
    title: "Build a working prototype",
    prompt: "Build a one-screen [APP] for [USER]. The main action is [ACTION]. Show an empty state, validate the input, save locally and restore it on reload. Use sample data. Include three steps I can follow to test the result.",
    check: "Try one complete action before adding another screen. Save an item, reload the page and check that it’s still there. Then submit an empty form.",
    picks: [["Bolt.new","Start with a browser preview you can test immediately. Describe one screen, what a button does and what should change after the click."],["Lovable","Choose this when you can describe a user journey more easily than the code. Start with the steps between opening the app and completing one task."],["Replit AI","Choose this if you want to inspect and change the generated code in a browser workspace."]]
  },
  {
    match: /\b(?:python|javascript|typescript|bash|debug\w*|refactor\w*|fix my code|coding|sql|shell script|write code)\b/,
    title: "Work on code",
    prompt: "Here is a minimal example [CODE]. I expected [EXPECTED] and got [ACTUAL]. Trace the first point where the values diverge. Suggest the smallest fix, then write a regression test and explain how to run it.",
    check: "Run a small example with an expected result. Try it again with missing input and review the changes before running them on real data.",
    picks: [["Cursor","Start here for a change spanning several files. Ask where the relevant behavior lives before requesting edits."],["GitHub Copilot","Choose this when you’re writing a function in your editor and want suggestions as you type."],["ChatGPT","Use this for a self-contained example or an unfamiliar error. Include the expected output and remove credentials."]]
  },
  {
    match: /\b(?:edit\w*|retouch\w*|fix|enhance|clean up|restore)\b.*\b(?:photos?|images?|pictures?|portraits?)\b|\b(?:photo|image|picture) edit\w*\b/,
    title: "Edit an existing photo",
    prompt: "Change only [AREA] in the attached photo. Make it [CHANGE]. Keep the original crop, faces, lighting direction and surrounding details intact. Match the grain and shadows at the boundary.",
    check: "Compare the result with the original at full size. Check faces, small lettering and the shadows around the edited area.",
    picks: [["Clipdrop","Choose this for a local correction, such as removing an object or adjusting the light."],["ChatGPT Images","Use this if you can describe the change in words. State which details must stay exactly as they are."],["Nano Banana","Try this for variations on a reference image, changing just one detail per round."]]
  },
  {
    match: /\b(?:scripts?|screenplays?)\b/,
    title: "Write a script",
    prompt: "Write a [DURATION] script for [AUDIENCE] about [TOPIC]. Open with a concrete problem, demonstrate one solution and finish with a single action. Put spoken lines and visual directions in separate columns. Mark any claim that needs a source.",
    check: "Read the opening aloud with a timer. Cut the first sentence and try again. If the story still makes sense, start with the second.",
    picks: [["ChatGPT","Start with the audience, running time and the one point viewers should remember. Ask for two different opening lines."],["Claude","Choose this when you already have a draft. Ask it to flag passages that repeat a point or sound awkward aloud."]]
  },
  {
    match: /\b(?:alternative[s]?|instead of|similar to|like|replace)\b.*\b(?:chatgpt|claude|gemini|perplexity)\b|\b(?:chatgpt|claude|gemini|perplexity)\b.*\balternatives?\b/,
    title: "Compare AI assistants",
    prompt: "Using only [SAMPLE NOTES], write a 90-word update for [READER]. Separate confirmed decisions from open questions. Quote the line supporting each deadline and flag missing owners.",
    check: "Give each assistant the same short task from your own work. Count how many facts you need to correct and how much rewriting it takes.",
    picks: [["Claude","Try this for editing a long draft while preserving the author’s voice."],["Gemini","Try this for questions that involve both text and images."],["ChatGPT","Try this for drafting and refining a document through follow-up questions."],["Perplexity","Choose this for a web question where you want to open the cited sources."]]
  }
];

export function findGuide(query:string) {
  const q = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
  if (/\b(?:transcrib\w*|transcription|transcripts?)\b/.test(q) && /\bmeetings?\b/.test(q))
    return guides.find(g=>g.title==="Turn a meeting into notes");
  if (/\b(?:python|javascript|typescript|bash|sql|shell script)\b/.test(q) && /\bscripts?\b/.test(q))
    return guides.find(g=>g.title==="Work on code");
  if (/\b(?:transcrib\w*|speech to text)\b/.test(q))
    return guides.find(g=>g.title==="Transcribe a recording");
  return guides.find(g=>g.match.test(q));
}
