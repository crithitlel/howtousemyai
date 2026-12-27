export interface PromptSection {
  title: string;
  prompts: string[];
}

export interface PromptLibrary {
  toolName: string;
  toolSlug: string; // must match /tools/[slug]
  title: string;
  description: string; // meta description
  intro: string;
  sections: PromptSection[];
  tips: string[];
}

export const PROMPT_LIBS: Record<string, PromptLibrary> = {
  "chatgpt": {
    "toolName": "ChatGPT",
    "toolSlug": "chatgpt",
    "title": "ChatGPT prompts for editing, writing and planning",
    "description": "Give the draft a reader and a purpose. For a client update, say what decision you need and when you need it.",
    "intro": "Give the draft a reader and a purpose. For a client update, say what decision you need and when you need it.",
    "sections": [
      {
        "title": "Writing & Editing",
        "prompts": [
          "Edit [DRAFT] for [READER]. Put the decision they need to make in the first sentence. Keep names, figures, deadlines and caveats intact. Flag any missing information after the draft.",
          "Find the sentence in [DRAFT] that a skeptical reader would challenge first. Quote it, explain what evidence is missing and offer a narrower claim the draft can support.",
          "Write 5 different opening paragraphs for an article about [TOPIC], each with a different hook: a question, a statistic, a story, a bold claim, and a common myth. Use only facts supplied in [NOTES]. Label hypothetical examples and omit unsupported statistics.",
          "Turn [PROJECT NOTES] into a handoff for the person taking over tomorrow. Start with the next action, list blockers and finish with open questions. Mark any disputed decision as unresolved.",
          "Proofread this text. List every error you find in a table (error, correction, reason), then output the corrected version: [PASTE TEXT]",
          "Write a [LENGTH]-word article about [TOPIC] for [AUDIENCE]. Use short paragraphs, subheadings, and concrete examples. Avoid filler phrases and clichés."
        ]
      },
      {
        "title": "Work & Productivity",
        "prompts": [
          "Summarize this document in 3 levels: one sentence, one paragraph, and one page of key points with page references: [PASTE TEXT]",
          "Fit [TASKS AND DURATIONS] around [FIXED APPOINTMENTS] during [WORK HOURS]. Reserve 20 minutes for interruptions. If the work exceeds the available time, show which deadline is at risk and what to postpone.",
          "Draft a diplomatic reply to this difficult email. I want to [YOUR GOAL] without damaging the relationship: [PASTE EMAIL]",
          "Turn these meeting notes into: 1) a decision log, 2) action items with owners and deadlines, 3) a 3-sentence summary for people who missed it: [PASTE NOTES] Leave missing owners or dates unassigned.",
          "Explain [COMPLEX TOPIC] to me like I'm a smart 15-year-old, then again at an expert level, then give me 3 questions to test my understanding.",
          "Act as my devil's advocate. I'm about to decide: [DECISION]. Give the strongest case against it and what I might be underestimating."
        ]
      },
      {
        "title": "Marketing & Business",
        "prompts": [
          "Write 10 email subject lines for [CAMPAIGN/OFFER] targeting [AUDIENCE]. Mix curiosity, urgency, and benefit-led angles. Max 45 characters each. Use only verified figures, quotes and deadlines from [EVIDENCE]. Flag any gaps.",
          "Create a competitor analysis framework for [YOUR PRODUCT] vs [COMPETITOR]. Compare positioning, pricing, strengths, weaknesses, and messaging gaps I can exploit.",
          "Group [ANONYMIZED SUPPORT QUESTIONS] by problem. Count distinct requests in each group. For the three most frequent problems, write a help article title in the words customers use.",
          "Draft the first screen of a page for [PRODUCT] aimed at [READER]. Address [OBJECTION] with one specific fact from [PRODUCT NOTES]. End with a button label that describes what happens next.",
          "Using [CANCELLATION NOTES], group stated reasons for leaving by frequency. Quote one anonymized example per reason. Separate your hypotheses from what customers actually said."
        ]
      },
      {
        "title": "Learning & Research",
        "prompts": [
          "Create a 30-day learning plan for [SKILL], 45 minutes per day. Structure: week themes, daily tasks, one free resource per day, and a weekly self-test.",
          "I'll paste text. Extract: key claims, the evidence given for each, and which claims are opinion vs fact. Format as a table: [PASTE TEXT]",
          "Teach me [TOPIC] using the Feynman technique: explain it simply, identify the gaps in your own explanation, then refine it twice.",
          "Quiz me on [TOPIC] with 10 questions, one at a time, increasing difficulty. After each answer, tell me if I'm right and explain why in 2 sentences.",
          "Compare the top 3 schools of thought on [TOPIC]. For each: core idea, best argument, biggest weakness, and one must-read source."
        ]
      },
      {
        "title": "Coding & Technical",
        "prompts": [
          "Review this code for bugs, edge cases, and readability. Rank issues by severity and show the fixed code: [PASTE CODE]",
          "Explain what this code does line by line, as if onboarding a junior developer, then suggest one refactor: [PASTE CODE]",
          "Write a [LANGUAGE] function that [EXACT BEHAVIOR]. Include input validation, error handling, and 3 unit tests covering edge cases.",
          "I'm getting this error: [PASTE ERROR]. Here's the relevant code: [PASTE CODE]. List the 3 most likely causes in order of probability and how to verify each.",
          "Act as a system design interviewer. Ask me to design [SYSTEM], challenge my answers, and score me at the end with specific improvements."
        ]
      }
    ],
    "tips": [
      "Name the reader and the decision they face. A manager approving overtime needs the cost and deadline in the opening line.",
      "Show, don't describe: paste an example of the tone or format you want and say 'match this.'",
      "Iterate in the same chat — 'make it shorter,' 'less formal,' 'add examples' — instead of restarting.",
      "Check the final draft against your source. Pay particular attention to dates, units and words such as “may” that can disappear in a rewrite.",
      "Remove private names, contact details and confidential information before sharing source material."
    ]
  },
  "midjourney": {
    "toolName": "Midjourney",
    "toolSlug": "midjourney",
    "title": "Midjourney prompts for portraits, scenes and composition",
    "description": "Choose a subject, a light source and a frame. Change one of those between runs so you can see what moved.",
    "intro": "Choose a subject, a light source and a frame. Change one of those between runs so you can see what moved.",
    "sections": [
      {
        "title": "Portraits & Characters",
        "prompts": [
          "Portrait of [SUBJECT] at a workshop bench, hands resting on worn oak, north window on camera left, soft shadow on the far cheek, eye-level medium shot, muted indigo apron --ar 4:5",
          "character concept art of [CHARACTER DESCRIPTION], full body, neutral pose, front view, detailed costume design, clean background, artstation style --ar 2:3",
          "candid street photography of [SUBJECT] in [CITY], golden hour, motion blur in background, Leica look, documentary style --ar 3:2",
          "dramatic low-key studio portrait of [SUBJECT], single rim light, black background, high contrast, editorial photography --ar 4:5",
          "[SUBJECT] as a Pixar-style 3D character, expressive eyes, soft global illumination, high detail render --ar 1:1"
        ]
      },
      {
        "title": "Products & Brand Shots",
        "prompts": [
          "premium product photography of [PRODUCT], floating on pastel gradient background, soft studio lighting, subtle reflection, advertising style --ar 4:5",
          "[PRODUCT] on a wet black slate surface, dramatic spotlight, water droplets, dark moody advertising shot, ultra detailed --ar 1:1",
          "flat lay of [PRODUCT + RELATED ITEMS], top-down view, warm natural light, linen texture background, lifestyle brand aesthetic --ar 1:1",
          "[PRODUCT] exploded view, technical illustration style, labeled components, clean white background, isometric perspective --ar 16:9",
          "billboard advertisement mockup for [BRAND/PRODUCT], bold minimal composition, single striking visual, lots of negative space for text --ar 16:9"
        ]
      },
      {
        "title": "Landscapes & Environments",
        "prompts": [
          "aerial drone shot of [LANDSCAPE] at sunrise, volumetric fog in valleys, god rays, National Geographic style --ar 16:9",
          "[LOCATION] in heavy rain at night, neon reflections on wet streets, cyberpunk atmosphere, cinematic composition --ar 21:9",
          "cozy interior of [SPACE], warm lamp light, rainy window, detailed textures, Studio Ghibli inspired --ar 3:2",
          "epic fantasy landscape, [DESCRIBE SCENE], dramatic scale, tiny figure for perspective, matte painting style --ar 21:9",
          "minimalist architectural photography of [BUILDING/STRUCTURE], strong geometric shadows, single accent color, Fstoppers style --ar 4:5"
        ]
      },
      {
        "title": "Logos & Graphic Design",
        "prompts": [
          "minimal vector logo for [BRAND], [ANIMAL/OBJECT] mark, flat design, 2 colors, clean geometry, white background --no photo detail, gradients",
          "vintage badge logo for [BRAND], [THEME] elements, circular composition, distressed texture, screen-print style --ar 1:1",
          "abstract geometric icon representing [CONCEPT], gradient of [COLOR 1] to [COLOR 2], modern tech branding, app icon style --ar 1:1",
          "hand-drawn mascot logo of [CHARACTER] for [BRAND TYPE], friendly expression, bold outlines, 3-color palette --ar 1:1"
        ]
      },
      {
        "title": "Styles Worth Stealing",
        "prompts": [
          "[ANY SUBJECT], double exposure with [SECOND ELEMENT], silhouette blend, minimal background",
          "[ANY SUBJECT] in isometric 3D diorama style, miniature scale, soft shadows, pastel palette --ar 1:1",
          "[ANY SUBJECT] as a risograph print, 2-color, visible grain, slight misregistration, zine aesthetic",
          "[ANY SUBJECT] in the style of a 1960s science textbook illustration, halftone shading, muted primaries",
          "[ANY SUBJECT] made entirely of [MATERIAL: glass/paper/moss/neon wire], studio lighting, macro detail --ar 1:1"
        ]
      }
    ],
    "tips": [
      "Structure prompts as: subject → style → lighting → camera/medium → parameters. Order matters less than completeness.",
      "--ar sets aspect ratio (4:5 portraits, 16:9 scenes, 1:1 products). --stylize 50–250 keeps results closer to your prompt.",
      "Use --no [thing] to remove elements (e.g. --no text, watermark, hands).",
      "Feed it a reference: paste an image URL first to guide composition and palette."
    ]
  },
  "claude": {
    "toolName": "Claude",
    "toolSlug": "claude",
    "title": "Claude prompts for reading and reviewing documents",
    "description": "Label each source and version. When the wording matters, ask for the passage behind each conclusion.",
    "intro": "Label each source and version. When the wording matters, ask for the passage behind each conclusion.",
    "sections": [
      {
        "title": "Long Documents & Analysis",
        "prompts": [
          "Compare [DRAFT A] with [DRAFT B]. List only changes to dates, prices or obligations. For each change, quote the relevant clause from both drafts and explain the practical effect. Mark missing clauses as missing.",
          "Compare these two documents. Build a table of: agreements, direct contradictions, and topics only one covers. Then tell me which is more credible and why: [PASTE BOTH]",
          "Here's a contract/agreement. Explain it in plain English section by section, flag anything unusual or one-sided, and list questions I should ask before signing: [PASTE TEXT]",
          "I'm pasting raw interview/meeting transcripts. Extract every distinct opinion expressed, who holds it, and where people disagree — quote the exact lines: [PASTE TRANSCRIPT]",
          "Read this report and produce an executive brief: situation, complication, key numbers, decision required, and your recommendation with confidence level: [PASTE REPORT]"
        ]
      },
      {
        "title": "Writing With Nuance",
        "prompts": [
          "Write a difficult message: I need to tell [WHO] that [HARD TRUTH] while preserving the relationship. Give me 3 versions: direct, gentle, and formal — and say which you'd send.",
          "Here's my draft. Don't rewrite it — instead, ask me the 5 questions whose answers would most improve it, then wait for my replies: [PASTE DRAFT]",
          "Adapt this text for 3 audiences: a CEO (skimmable, business impact), an engineer (precise, technical), and a new customer (warm, jargon-free): [PASTE TEXT]",
          "Write [PIECE] in my voice. Here are 2 samples of my writing — match sentence rhythm, vocabulary level, and how I open and close: [PASTE SAMPLES]",
          "Critique this piece the way a top editor at [PUBLICATION] would: line-level notes plus a verdict on whether the core idea is strong enough: [PASTE TEXT]"
        ]
      },
      {
        "title": "Thinking & Decisions",
        "prompts": [
          "Help me think through [DECISION] with a structure: what I control vs don't, reversible vs irreversible aspects, best/worst/most-likely outcomes, and what evidence would change my mind.",
          "Steelman both sides of [ISSUE] so well that a supporter of each would say 'that's fair.' Then identify the crux — the single question that actually decides it.",
          "I believe [BELIEF/PLAN]. Act as a red team: attack the assumptions, find the failure modes, and rate the overall risk 1–10 with reasoning.",
          "Walk me through [PROBLEM] using first principles: strip away assumptions, list what's fundamentally true, and rebuild the solution from scratch.",
          "I keep going back and forth on [DILEMMA]. Interview me one question at a time to uncover what I actually want, then reflect it back."
        ]
      },
      {
        "title": "Coding & Technical",
        "prompts": [
          "Here's my codebase context and a bug: [PASTE CODE + ERROR]. Identify the likely cause and cite the evidence before proposing any fix. Then give the minimal patch.",
          "Refactor this code for readability without changing behavior. Explain each change and why it's safer or clearer: [PASTE CODE]",
          "Write comprehensive tests for this function: happy path, edge cases, and failure modes. Use [FRAMEWORK]: [PASTE CODE]",
          "Act as a senior engineer reviewing my architecture plan: [DESCRIBE PLAN]. What breaks at 10x scale? What's over-engineered today?",
          "Translate this [LANGUAGE A] code to [LANGUAGE B], keeping idiomatic style in the target language — not a literal translation: [PASTE CODE]"
        ]
      }
    ],
    "tips": [
      "Paste everything — Claude handles very long context well, and more context reliably beats clever phrasing.",
      "Use 'don't rewrite — ask me questions first' to keep control of your own voice in writing tasks.",
      "Give it your writing samples when tone matters; it's unusually good at matching them.",
      "Remove private names, contact details and confidential information before sharing source material."
    ]
  },
  "gemini": {
    "toolName": "Gemini",
    "toolSlug": "gemini",
    "title": "Gemini prompts for email and document review",
    "description": "Provide the relevant thread or files. Check account permissions before relying on connected apps.",
    "intro": "Provide the relevant thread or files. Check account permissions before relying on connected apps.",
    "sections": [
      {
        "title": "Gmail & Communication",
        "prompts": [
          "Read [EMAIL THREAD]. Identify the latest request, what has already been agreed and which deadline is uncertain. Draft a reply under 100 words that asks one question to clear up the uncertainty.",
          "Turn these scattered thoughts into a clear, skimmable email with a subject line, one-line ask up front, and bullet details: [PASTE THOUGHTS]",
          "Write 3 versions of a follow-up email for [SITUATION]: polite nudge (day 3), firmer check-in (day 7), final notice (day 14).",
          "Rewrite this email to sound confident instead of apologetic — remove hedging words but keep it friendly: [PASTE EMAIL]"
        ]
      },
      {
        "title": "Docs, Sheets & Workspace",
        "prompts": [
          "Create a project plan table for [PROJECT]: phases, tasks, owners, deadlines, dependencies, and status column — ready to paste into Sheets.",
          "I'll paste spreadsheet data. Identify trends, outliers, and the 3 most decision-relevant insights, then suggest 2 charts that would show them best: [PASTE DATA]",
          "Write the formula I need in Google Sheets: I want to [EXACT GOAL, e.g. 'sum column B where column A contains X and date in C is this month']. Explain it briefly.",
          "Outline a [DOC TYPE: proposal/brief/one-pager] for [TOPIC] with section headings and 2-3 bullet prompts under each, so I can fill it in fast."
        ]
      },
      {
        "title": "Research With Fresh Info",
        "prompts": [
          "What are the most recent developments in [TOPIC] as of this month? Cite sources with links and separate confirmed facts from speculation.",
          "Compare [PRODUCT A] vs [PRODUCT B] using current prices and features. Build a table and end with 'choose A if… / choose B if…'.",
          "Find 5 recent, credible articles about [TOPIC], summarize each in 2 sentences, and note any points where they disagree.",
          "I'm traveling to [PLACE] on [DATES]. Build an itinerary using realistic opening hours and travel times, with a rainy-day backup for each day."
        ]
      },
      {
        "title": "Multimodal (Images & Video)",
        "prompts": [
          "[ATTACH IMAGE] Describe everything relevant in this image, then answer: [YOUR QUESTION ABOUT IT]",
          "[ATTACH SCREENSHOT] Explain what's happening in this error/interface and give me step-by-step instructions to fix or proceed.",
          "[ATTACH PHOTO OF DOCUMENT] Extract all text and structure it as a clean table/list. Flag anything you're unsure you read correctly.",
          "[ATTACH CHART] Interpret this chart: the trend, the anomaly, and the one-sentence takeaway I should tell my team."
        ]
      },
      {
        "title": "Everyday Power Moves",
        "prompts": [
          "Plan my week: here are my commitments and goals: [PASTE]. Build a realistic schedule with focus blocks, buffers, and one thing to drop.",
          "Explain [TOPIC IN THE NEWS] neutrally: what happened, why it matters, what the main sides claim, and what's still unknown.",
          "Create a comparison of the top 3 options for [PURCHASE/SERVICE] in my budget of [AMOUNT], with current typical prices and one gotcha per option.",
          "Draft a YouTube script outline about [TOPIC]: hook (first 15 seconds), 3 sections with talking points, and an ending CTA."
        ]
      }
    ],
    "tips": [
      "Use Gemini inside Gmail/Docs/Sheets for context-aware help — it reads the document you're in.",
      "Ask for sources and links when researching; Gemini can ground answers in live search results.",
      "Attach images and screenshots liberally — multimodal questions are where it beats most rivals.",
      "For Sheets formulas, describe the goal in plain words and let it write the syntax.",
      "Remove private names, contact details and confidential information before sharing source material."
    ]
  },
  "suno": {
    "toolName": "Suno",
    "toolSlug": "suno",
    "title": "Suno prompts for original song briefs",
    "description": "Describe the arrangement, vocal delivery and pacing. Check the rights attached to your plan before publishing.",
    "intro": "Describe the arrangement, vocal delivery and pacing. Check the rights attached to your plan before publishing.",
    "sections": [
      {
        "title": "Style Prompts by Genre",
        "prompts": [
          "melancholic indie folk, fingerpicked acoustic guitar, soft male vocals, tape hiss, intimate bedroom recording, slow tempo",
          "upbeat 80s synthwave, punchy drum machine, neon arpeggios, female vocals with reverb, driving bassline, 118 bpm",
          "gritty southern rock, slide guitar, raspy male vocals, stomping rhythm, whiskey-bar energy",
          "lo-fi hip hop, dusty vinyl texture, jazzy piano samples, laid-back boom bap drums, instrumental",
          "epic orchestral trailer music, massive percussion, choir swells, heroic brass theme, cinematic build Use only verified figures, quotes and deadlines from [EVIDENCE]. Flag any gaps.",
          "sunny reggae-pop, offbeat guitar skank, warm bass, relaxed male vocals, beach-day mood",
          "dark melodic techno, hypnotic pulse, analog synth stabs, minimal vocals, late-night warehouse feel, 124 bpm"
        ]
      },
      {
        "title": "Lyric Structure Templates",
        "prompts": [
          "[Verse 1]\\n(4 lines setting the scene about [TOPIC])\\n[Chorus]\\n(4 catchy lines, repeat the hook phrase '[HOOK]')\\n[Verse 2]\\n(4 lines developing the story)\\n[Chorus]\\n[Bridge]\\n(2-3 lines, emotional shift)\\n[Chorus]",
          "[Intro]\\n(spoken or hummed line)\\n[Verse]\\n[Pre-Chorus]\\n(2 lines building tension)\\n[Chorus]\\n[Verse]\\n[Pre-Chorus]\\n[Chorus]\\n[Outro]\\n(fade on the hook)",
          "Write a song about [SPECIFIC MOMENT, not a general theme] — small concrete details beat big abstract words. Mention [OBJECT], [PLACE], and [TIME OF DAY].",
          "[Chorus]\\nStart the song with the chorus for instant hook — then [Verse 1] explains how we got here."
        ]
      },
      {
        "title": "Instrumentals & Background Music",
        "prompts": [
          "calm ambient piano, soft pad textures, gentle rainfall atmosphere, no drums, meditative, instrumental",
          "corporate background music, light acoustic guitar, subtle percussion, optimistic and unobtrusive, instrumental",
          "energetic sports montage rock, driving drums, power chords, rising intensity, instrumental",
          "cozy jazz café trio, brushed drums, walking upright bass, warm piano, low-key, instrumental",
          "8-bit video game theme, chiptune melody, upbeat loop-friendly structure, instrumental"
        ]
      },
      {
        "title": "Occasions & Fun",
        "prompts": [
          "happy birthday song for [NAME], mention [INSIDE JOKE/HOBBY], upbeat pop, singalong chorus with their name",
          "wedding first-dance ballad about [COUPLE'S STORY], soft piano and strings, romantic male-female duet",
          "funny country song about [MUNDANE PROBLEM, e.g. losing the TV remote], exaggerated twang, storytelling verses",
          "hype anthem for [TEAM/EVENT NAME], stadium chant chorus, heavy drums, crowd energy",
          "lullaby for [CHILD'S NAME], gentle female humming, music box melody, very slow and soft"
        ]
      }
    ],
    "tips": [
      "Keep style and lyrics separate: genre/mood/instruments in the style box, actual words in the lyrics box.",
      "Structure tags like [Verse], [Chorus], [Bridge], [Outro] strongly steer song shape — use them.",
      "Generate 3–4 takes of the same prompt and keep the best; variance between runs is big.",
      "Concrete beats abstract in lyrics: 'coffee going cold on the dashboard' outperforms 'feeling sad.'",
      "Suno limits free-plan songs to noncommercial use. Check the terms that applied when the track was created before distributing it."
    ]
  },
  "elevenlabs": {
    "toolName": "ElevenLabs",
    "toolSlug": "elevenlabs",
    "title": "ElevenLabs prompts for voiceover scripts",
    "description": "Read the text aloud first. Spell out unusual names and test one difficult sentence before recording the whole script.",
    "intro": "Read the text aloud first. Spell out unusual names and test one difficult sentence before recording the whole script.",
    "sections": [
      {
        "title": "Narration & Voiceover Scripts",
        "prompts": [
          "[PRODUCT] has two settings. Start with the quieter one. Wait five seconds. If you still hear [SOUND], turn the dial one click to the right.",
          "Have you ever wondered why [QUESTION]? The answer is more surprising than you'd think... [PAUSE] It all starts with [TOPIC].",
          "Chapter [N]. [CHAPTER TITLE]. ... [FIRST PARAGRAPH OF CHAPTER — keep sentences under 20 words for natural pacing.]",
          "In this tutorial, we'll cover three things: first, [POINT 1]. Second, [POINT 2]. And finally, [POINT 3]. Let's start with the basics."
        ]
      },
      {
        "title": "Ads & Promos",
        "prompts": [
          "Before [PRODUCT], [TASK] took [VERIFIED TIME]. Here is what changed when we switched to [FEATURE].",
          "This week only: [OFFER]. Don't miss it — visit [WEBSITE] today.",
          "Open [PRODUCT] and choose [FEATURE]. In this demo, we’ll turn [INPUT] into [RESULT]."
        ]
      },
      {
        "title": "Character & Emotion Direction",
        "prompts": [
          "Write dialogue with emotional cues in the text itself: \"I can't believe it... we actually did it! We really, truly did it!\" — repetition and ellipses create excitement better than settings.",
          "For a calm, trustworthy tone: short declarative sentences. Periods, not exclamation marks. \"This is how it works. Step by step. No surprises.\"",
          "For suspense: trailing ellipses and em-dashes. \"Something was wrong... the door — the one I'd locked — stood open.\""
        ]
      },
      {
        "title": "Settings That Matter",
        "prompts": [
          "Stability 40-50% + Similarity 75% = expressive narration (YouTube, stories). Stability 70%+ = consistent corporate/e-learning reads.",
          "Long audiobook? Generate chapter by chapter, same seed voice, and keep paragraphs under 800 characters per generation for consistency.",
          "Use speaker boost for quiet source voices; turn it off if the voice sounds compressed or artifacts appear."
        ]
      }
    ],
    "tips": [
      "Punctuation is direction: ellipses add pauses, dashes add drama, ALL CAPS adds emphasis (sparingly).",
      "Keep sentences under ~20 words — long clauses cause robotic pacing.",
      "Generate 2-3 takes; picking the best beats fiddling with settings endlessly.",
      "Spell out numbers, acronyms, and URLs the way you want them spoken (\"eleven labs dot io\")."
    ]
  },
  "runway": {
    "toolName": "Runway",
    "toolSlug": "runway",
    "title": "Runway prompts for camera moves and shot design",
    "description": "Decide what moves in the frame. For an image-based shot, describe the motion and leave the existing composition alone.",
    "intro": "Decide what moves in the frame. For an image-based shot, describe the motion and leave the existing composition alone.",
    "sections": [
      {
        "title": "Cinematic Shots",
        "prompts": [
          "The camera stays at table height. A hand slides [OBJECT] into a shaft of sunlight, then releases it. Focus shifts from the fingers to the engraved surface. The background stays still.",
          "aerial drone shot flying over [LANDSCAPE], camera slowly tilting down, morning fog rolling through, epic scale",
          "handheld tracking shot following [SUBJECT] walking through [BUSY LOCATION], motion blur on crowd, documentary energy",
          "static wide shot of [SCENE], only [ONE ELEMENT] moving — wind in trees, flickering neon — everything else still, moody and quiet"
        ]
      },
      {
        "title": "Product & Brand Video",
        "prompts": [
          "360-degree orbit around [PRODUCT] floating on dark background, studio rim lighting, slow rotation, premium ad aesthetic",
          "macro close-up of [PRODUCT DETAIL], light sweeping across the surface, water droplets, ultra slow motion",
          "[PRODUCT] assembling itself from parts mid-air, clean white studio, satisfying precise motion, minimal shadows"
        ]
      },
      {
        "title": "Camera Language That Works",
        "prompts": [
          "Start prompts with the camera move: \"slow push-in\", \"orbit left\", \"crane up\", \"tracking shot\" — Gen models obey camera verbs better than adjectives.",
          "One subject action per clip: \"she turns toward camera\" works; three simultaneous actions collapse into mush.",
          "Add \"subtle motion\" or \"gentle camera drift\" to keep b-roll calm instead of warping."
        ]
      },
      {
        "title": "Stylized & Experimental",
        "prompts": [
          "[SCENE] in the style of a 1980s VHS home video, tape grain, slight tracking errors, warm faded colors",
          "timelapse of [SUBJECT/SCENE] transforming from [STATE A] to [STATE B], clouds streaking overhead",
          "[SUBJECT] made of flowing liquid chrome, morphing slowly, black void background, studio reflections"
        ]
      }
    ],
    "tips": [
      "Camera verb first, subject action second, style last — order changes results dramatically.",
      "Shorter prompts often move better; over-described scenes render as near-stills.",
      "Use image-to-video with a strong keyframe when you need brand-exact looks.",
      "Use the shortest available test clip to check the movement before making a longer take."
    ]
  },
  "canva-ai": {
    "toolName": "Canva AI",
    "toolSlug": "canva-ai",
    "title": "Canva AI prompts for layouts and graphics",
    "description": "Name the canvas size, the reading order and the space you need for copy. Set final text in an editable layer.",
    "intro": "Name the canvas size, the reading order and the space you need for copy. Set final text in an editable layer.",
    "sections": [
      {
        "title": "Magic Media (Image Generation)",
        "prompts": [
          "Overhead product photo for a square catalog tile. Place [ITEM] in the lower right on matte cream paper. Light from the left. Leave the upper third clear for a two-line heading. No lettering.",
          "isometric 3D illustration of [CONCEPT], soft gradients, [BRAND COLOR] palette, clean tech-startup style",
          "watercolor illustration of [SUBJECT], loose brushstrokes, white background, gentle earthy tones",
          "photo of [PERSON TYPE] using [PRODUCT/SERVICE] in [SETTING], candid, bright airy lighting, lifestyle brand feel"
        ]
      },
      {
        "title": "Magic Write (Copy)",
        "prompts": [
          "Write 5 Instagram captions for [POST TOPIC] in a [PLAYFUL/PROFESSIONAL] voice, each under 125 characters, with one emoji and one hashtag.",
          "Write a 3-slide carousel script about [TOPIC]: hook slide, value slide, CTA slide. Max 20 words per slide.",
          "Turn these bullet points into a short brand story for our About page, warm and confident, 120 words: [PASTE BULLETS]",
          "Write 10 headline options for a [FLYER/BANNER] promoting [OFFER], max 8 words each, action-first."
        ]
      },
      {
        "title": "Magic Design & Presentations",
        "prompts": [
          "A pitch deck for [BUSINESS] targeting [INVESTOR/CLIENT TYPE], modern minimal style in [BRAND COLORS]",
          "An Instagram story series (3 frames) announcing [EVENT/LAUNCH], bold typography, high contrast",
          "A one-page infographic explaining [PROCESS] in 4 steps, friendly icons, [COLOR] accent"
        ]
      }
    ],
    "tips": [
      "Set your Brand Kit first — every AI output then inherits your fonts and colors automatically.",
      "For Magic Media, name a style (flat-lay, isometric, watercolor) — unstyled prompts return generic stock looks.",
      "Magic Write inside a design keeps text lengths fitting the template; use it there, not in a blank doc.",
      "Generate, then edit manually — Canva's strength is that AI output lands in a fully editable canvas."
    ]
  },
  "leonardo-ai": {
    "toolName": "Leonardo.ai",
    "toolSlug": "leonardo-ai",
    "title": "Leonardo.ai prompts for game assets and illustrations",
    "description": "Design for the size people will actually see. Shrink each icon to its target size and check the silhouette.",
    "intro": "Design for the size people will actually see. Shrink each icon to its target size and check the silhouette.",
    "sections": [
      {
        "title": "Game Assets & Icons",
        "prompts": [
          "Inventory icon of [ITEM], isolated on a solid dark field, one clear silhouette, pale rim light from the upper left, no lettering, readable at 48 pixels.",
          "isometric fantasy building, [TYPE: tavern/blacksmith/tower], warm window light, detailed stonework, game art style — Negative: people, text, photo-realism",
          "sprite sheet style, [CREATURE] in 4 poses, consistent design, flat lighting, white background — Negative: shadows, background scenery"
        ]
      },
      {
        "title": "Consistent Characters",
        "prompts": [
          "character reference sheet of [CHARACTER DESCRIPTION], front view and side view, neutral pose, flat lighting, plain background, concept art style — Negative: multiple characters, busy background",
          "portrait of [SAME CHARACTER DESCRIPTION], now [NEW POSE/EMOTION/SCENE] — reuse the exact same descriptor phrase every generation; consistency comes from repeated wording plus the same model and seed."
        ]
      },
      {
        "title": "Product & Marketing",
        "prompts": [
          "commercial product photo of [PRODUCT], floating with dynamic splash of [LIQUID/ELEMENT], studio lighting, dark backdrop, advertising style — Negative: text, watermark, deformed",
          "[PRODUCT] on marble surface with soft morning window light, minimal styling, premium lifestyle aesthetic — Negative: clutter, oversaturation"
        ]
      },
      {
        "title": "Concept Art & Environments",
        "prompts": [
          "epic environment concept art, [SCENE DESCRIPTION], dramatic scale, volumetric light rays, matte painting quality — Negative: characters, text, frame",
          "moody interior of [LOCATION], cinematic lighting, detailed props telling a story, unreal engine render style — Negative: people, blur, distortion"
        ]
      }
    ],
    "tips": [
      "Pick the model to match the job (Phoenix/photoreal vs stylized models) — the same prompt changes completely across models.",
      "For character consistency: identical descriptor phrase + same model + fixed seed.",
      "Use Elements sliders at low strength first — stacking them high overcooks the style."
    ]
  },
  "perplexity": {
    "toolName": "Perplexity",
    "toolSlug": "perplexity",
    "title": "Perplexity prompts for evidence checks and research",
    "description": "For a changing topic, set a cutoff date and specify which sources count. Open the cited pages before quoting them.",
    "intro": "For a changing topic, set a cutoff date and specify which sources count. Open the cited pages before quoting them.",
    "sections": [
      {
        "title": "Deep Research",
        "prompts": [
          "Investigate [CLAIM] in [REGION] as of [DATE]. Find the original publication and a credible challenge. Give the date, population and direct link for each. Separate what the evidence supports from what remains uncertain.",
          "What does the peer-reviewed research actually say about [CLAIM/TOPIC]? Separate strong evidence from preliminary findings, with citations.",
          "Build a timeline of [EVENT/DEVELOPMENT] with dates and sources, then summarize the three most important turning points.",
          "Who are the leading experts/critics on [TOPIC] and what does each argue? One paragraph per person with a source."
        ]
      },
      {
        "title": "Buying & Comparison Research",
        "prompts": [
          "Compare [PRODUCT A] vs [PRODUCT B] vs [PRODUCT C] on price, key features, and known problems, using reviews from the last 6 months. Table format, then a recommendation by use case.",
          "What are the most common complaints about [PRODUCT/SERVICE] in recent user reviews and forums? Group them by theme with sources.",
          "What's the best [PRODUCT CATEGORY] under [BUDGET] as of right now? Prioritize recent reviews and note anything about to be replaced by a newer model."
        ]
      },
      {
        "title": "Fact-Checking & Verification",
        "prompts": [
          "Is this claim accurate: \"[PASTE CLAIM]\"? Rate it true/mostly true/misleading/false, explain the nuance, and cite primary sources.",
          "Find the original source of this statistic: \"[STAT]\". Who first published it, when, and is it still current?",
          "What do credible sources on different sides say about [CONTESTED TOPIC]? Present the strongest sourced version of each position."
        ]
      },
      {
        "title": "Staying Current",
        "prompts": [
          "What happened in [INDUSTRY/TOPIC] this week? Top 5 developments, one sentence each, with sources, ranked by importance.",
          "Summarize the latest on [ONGOING STORY] as of today — what's confirmed, what's rumored, what's next.",
          "What new [TOOLS/PAPERS/PRODUCTS] in [FIELD] launched this month that are worth attention? One line on why each matters."
        ]
      }
    ],
    "tips": [
      "Ask one focused question per query — Perplexity's citations get vague when you bundle topics.",
      "Add \"from the last 6 months\" or \"as of this week\" to force recency.",
      "Click through to sources on anything important — synthesis is good, but verify before you cite.",
      "Use Focus modes (Academic, Reddit) to steer which sources it searches.",
      "Remove private names, contact details and confidential information before sharing source material."
    ]
  },
  "github-copilot": {
    "toolName": "GitHub Copilot",
    "toolSlug": "github-copilot",
    "title": "GitHub Copilot prompts for code changes and tests",
    "description": "Specify the behavior that must stay the same. Review the diff and run the tests yourself.",
    "intro": "Specify the behavior that must stay the same. Review the diff and run the tests yourself.",
    "sections": [
      {
        "title": "Comment-Driven Completions",
        "prompts": [
          "// Implement [FUNCTION] for [INPUT]. Return [OUTPUT] for valid data. On missing or malformed input, follow the error convention in [EXAMPLE]. Include tests for empty input and both boundary values.",
          "// Fetch [DATA] from [API/DB], handle timeout and network errors, retry once before failing",
          "// Convert [FORMAT A] to [FORMAT B], preserving [SPECIFIC FIELDS]",
          "// TODO: refactor this to use [PATTERN/LIBRARY] instead of [CURRENT APPROACH]"
        ]
      },
      {
        "title": "Copilot Chat — Debugging & Review",
        "prompts": [
          "/explain why this function might fail with [SPECIFIC INPUT]",
          "/fix this error, explaining the root cause before the fix: [PASTE ERROR]",
          "Review this diff for edge cases I might have missed, focusing on null/undefined handling and off-by-one errors.",
          "Suggest 3 test cases that would have caught this bug: [PASTE BUGGY CODE]"
        ]
      },
      {
        "title": "Copilot Chat — Generating Code",
        "prompts": [
          "/tests generate unit tests for this function covering happy path, empty input, and error cases",
          "Write a [LANGUAGE] class for [PURPOSE] following the same style as [OPEN FILE/PATTERN].",
          "Refactor this function to reduce nesting and improve readability without changing behavior: [PASTE CODE]"
        ]
      }
    ],
    "tips": [
      "Keep relevant files open in other tabs — Copilot reads open-tab context, not just the current file.",
      "Write the function signature and a comment first; let Copilot fill the body rather than guessing from nothing.",
      "Use Copilot Chat's /fix and /explain for debugging — faster than pasting into a separate chatbot."
    ]
  },
  "notion-ai": {
    "toolName": "Notion AI",
    "toolSlug": "notion-ai",
    "title": "Notion AI prompts for project notes and decisions",
    "description": "Start with a page the assistant can access. Keep decisions, proposals and open questions in separate groups.",
    "intro": "Start with a page the assistant can access. Keep decisions, proposals and open questions in separate groups.",
    "sections": [
      {
        "title": "Meeting Notes & Docs",
        "prompts": [
          "From [MEETING NOTES], make a table of agreed actions, owners and due dates. Use “unassigned” or “unscheduled” for gaps. Put proposals that still need approval below the table. Leave missing owners or dates unassigned.",
          "Turn these rough meeting notes into a clean structured doc with headers: [PASTE NOTES]",
          "Write a project brief for [PROJECT] with sections: Problem, Goal, Scope, Timeline, Success Metrics.",
          "Draft a Notion wiki page explaining [PROCESS] for new team members, step by step."
        ]
      },
      {
        "title": "Databases & Organization",
        "prompts": [
          "Suggest a database schema (properties and types) for tracking [USE CASE, e.g. content calendar, CRM, bug tracker].",
          "Write a formula that calculates [SPECIFIC LOGIC] based on these properties: [LIST PROPERTIES]",
          "Generate 10 realistic sample rows for a database tracking [USE CASE] so I can test my views."
        ]
      },
      {
        "title": "Writing Inside Notion",
        "prompts": [
          "Continue writing this page in the same tone and structure, picking up from where I left off.",
          "Improve the writing on this page: clearer, more concise, same key points.",
          "Translate this page to [LANGUAGE], keeping formatting and headers intact."
        ]
      }
    ],
    "tips": [
      "Use AI directly inside a page — it reads page content, so 'summarize this' works without pasting anything.",
      "Ask it to match tone/structure of the existing page when continuing writing — keeps docs consistent.",
      "Use it for first drafts of wiki/process docs, then have a teammate review for accuracy.",
      "Remove private names, contact details and confidential information before sharing source material."
    ]
  },
  "grammarly": {
    "toolName": "Grammarly",
    "toolSlug": "grammarly",
    "title": "Grammarly prompts for tone and clarity",
    "description": "Identify who will read the message and what they should do next. Keep the original nearby to catch changes in meaning.",
    "intro": "Identify who will read the message and what they should do next. Keep the original nearby to catch changes in meaning.",
    "sections": [
      {
        "title": "Rewrite & Tone Prompts",
        "prompts": [
          "Revise [MESSAGE] for a customer whose shipment is late. Preserve the delivery estimate and refund terms exactly. State the next action in the first two lines. Do not promise a new date.",
          "Make this email more concise — cut it by a third while keeping the key ask: [PASTE EMAIL]",
          "Rewrite this so it sounds less apologetic and more direct: [PASTE TEXT]",
          "Adjust this message for a [SENIOR EXECUTIVE / CUSTOMER / COWORKER] audience: [PASTE TEXT]"
        ]
      },
      {
        "title": "Drafting From Scratch",
        "prompts": [
          "Draft a follow-up email after [MEETING/EVENT], mentioning [KEY POINTS], with a clear next step.",
          "Write a short LinkedIn post about [TOPIC] in a professional but personable tone.",
          "Draft a polite decline to this request, leaving the door open for the future: [PASTE REQUEST]"
        ]
      },
      {
        "title": "Editing Passes",
        "prompts": [
          "Check this for tone — does it read as passive-aggressive anywhere? Flag specific lines: [PASTE TEXT]",
          "Simplify this paragraph for a general audience, removing jargon: [PASTE TEXT]"
        ]
      }
    ],
    "tips": [
      "Set your tone goals (formal, friendly, confident) in settings so suggestions match your actual voice.",
      "Use the rewrite feature on full paragraphs, not just sentences, for coherent tone shifts.",
      "Grammarly's AI works everywhere via the browser extension — draft in Gmail, LinkedIn, or Docs directly.",
      "Review suggested tone changes for your industry — 'friendly' looks different in legal vs. marketing writing."
    ]
  },
  "descript": {
    "toolName": "Descript",
    "toolSlug": "descript",
    "title": "Descript prompts for audio editing and transcripts",
    "description": "Duplicate the project before editing. Compare the original and processed sound at the same volume.",
    "intro": "Duplicate the project before editing. Compare the original and processed sound at the same volume.",
    "sections": [
      {
        "title": "Cleanup Workflow",
        "prompts": [
          "Duplicate a 15-second excerpt with both speech and silence. Compare the untreated audio with a lightly cleaned version. Listen for clipped consonants and a metallic sound before applying the setting to the full recording.",
          "Select all 'uh,' 'um,' and long pauses via Filler Word Detection, review each before bulk-deleting.",
          "Use Multitrack for interviews so you can edit each speaker's audio independently without affecting the other."
        ]
      },
      {
        "title": "Overdub Scripts (Voice Cloning)",
        "prompts": [
          "Write corrected line: [ORIGINAL MISTAKE], generate via Overdub to patch a flubbed word instead of re-recording.",
          "Draft a short intro/outro script for your podcast to generate consistently across every episode: 'Welcome back to [SHOW]. I'm [HOST]...'"
        ]
      },
      {
        "title": "Repurposing Content",
        "prompts": [
          "Use Underlord/AI to find the 3 most quotable moments in this episode for social clips.",
          "Generate chapter markers based on topic shifts in this transcript.",
          "Write a 2-sentence episode description summarizing the main topic and one key takeaway."
        ]
      }
    ],
    "tips": [
      "Edit the transcript text to cut audio/video — deleting a word deletes that moment in the recording.",
      "Overdub needs your voice trained first (with consent) — use it for small fixes, not full re-writes.",
      "Export multiple formats (square for social, 16:9 for YouTube) from the same edited project."
    ]
  },
  "synthesia": {
    "toolName": "Synthesia",
    "toolSlug": "synthesia",
    "title": "Synthesia prompts for training video scripts",
    "description": "Give each scene one action. Leave enough time for the viewer to find the control on screen.",
    "intro": "Give each scene one action. Leave enough time for the viewer to find the control on screen.",
    "sections": [
      {
        "title": "Training & Explainer Scripts",
        "prompts": [
          "Open [SCREEN]. Find [CONTROL] beside [LANDMARK]. Select it once. When [CONFIRMATION] appears, compare the displayed value with [EXPECTED VALUE]. If they differ, pause here.",
          "Step one: [ACTION]. Once you've done that, move on to step two: [ACTION]. [PAUSE] Take a moment to try this yourself.",
          "Common mistake to avoid: [MISTAKE]. Instead, always [CORRECT APPROACH]."
        ]
      },
      {
        "title": "Product & Sales Videos",
        "prompts": [
          "Hi, I'm [NAME/ROLE]. Today I want to show you how [PRODUCT] solves [PROBLEM] in three simple steps.",
          "Here's what makes [PRODUCT] different: [KEY DIFFERENTIATOR]. Let me show you why that matters."
        ]
      },
      {
        "title": "Pacing & Delivery Tips (in script form)",
        "prompts": [
          "Use short sentences. Avatars deliver these more naturally than long, clause-heavy ones.",
          "Add [PAUSE] markers mentally by using periods and line breaks — Synthesia paces on punctuation.",
          "Write numbers and acronyms as you want them spoken: 'twenty twenty-six' not '2026'."
        ]
      }
    ],
    "tips": [
      "Keep sentences short — under 20 words reads far more naturally from an AI avatar.",
      "Match the avatar to the content: formal avatars for training, casual ones for social/product videos.",
      "Localize by translating the script, not just dubbing — Synthesia can generate the same video in multiple languages."
    ]
  },
  "gamma": {
    "toolName": "Gamma",
    "toolSlug": "gamma",
    "title": "Gamma prompts for presentation outlines",
    "description": "Define the decision the deck should support. Supply the numbers and specify which assumptions still need testing.",
    "intro": "Define the decision the deck should support. Supply the numbers and specify which assumptions still need testing.",
    "sections": [
      {
        "title": "Full Presentations",
        "prompts": [
          "Build a five-slide decision brief for [AUDIENCE] from [NOTES]. Cover the decision, current cost, two options, main risk and next step. Give each slide a claim and its supporting evidence. Label missing numbers.",
          "Generate a 10-slide training deck on [TOPIC] for [AUDIENCE], with one key idea per slide and a summary slide at the end.",
          "Build a project kickoff deck: goals, timeline, team, risks, and next steps for [PROJECT]."
        ]
      },
      {
        "title": "One-Pagers & Docs",
        "prompts": [
          "Create a one-page project brief for [PROJECT]: objective, scope, timeline, owners.",
          "Generate a comparison one-pager for [OPTION A] vs [OPTION B] with a recommendation at the bottom."
        ]
      },
      {
        "title": "Refining Generated Decks",
        "prompts": [
          "Make this deck more concise — cut to the essential point per slide.",
          "Rewrite slide 3 to be more persuasive for a skeptical audience.",
          "Regenerate the visuals on this slide in a more minimal, corporate style."
        ]
      }
    ],
    "tips": [
      "Give Gamma structure in the prompt (bullet the sections you want) — it follows outlines closely.",
      "Use card-by-card editing to regenerate just one slide instead of the whole deck.",
      "Gamma decks also work as standalone webpages — useful for sharing without a 'presentation' feel."
    ]
  },
  "chatgpt-images": {
    "toolName": "ChatGPT Images",
    "toolSlug": "chatgpt-images",
    "title": "ChatGPT Images prompts for illustrations and image edits",
    "description": "Specify the crop and where the image will appear. For edits, list the details that must survive unchanged.",
    "intro": "Specify the crop and where the image will appear. For edits, list the details that must survive unchanged.",
    "sections": [
      {
        "title": "Illustrations & Concepts",
        "prompts": [
          "Draw a cutaway of [OBJECT] for a classroom handout. Use a white background, one blue highlight on [PART] and generous margins for labels. Leave the labels blank so I can add them after checking the drawing.",
          "a whimsical children's-book style illustration of [SUBJECT], warm colors, soft outlines, friendly and inviting",
          "an isometric illustration of [SCENE/OBJECT], clean vector style, soft gradients, tech-startup aesthetic",
          "a detailed line-art illustration of [SUBJECT], black ink on white, intricate cross-hatching, editorial style"
        ]
      },
      {
        "title": "Logos & Icons",
        "prompts": [
          "a minimal, modern logo for a brand called [NAME], featuring a [SIMPLE OBJECT/ANIMAL], flat design, two colors, on a plain white background",
          "a set of 4 simple app icons representing [CONCEPTS], consistent flat style, rounded corners, matching color palette"
        ]
      },
      {
        "title": "Product & Social Graphics",
        "prompts": [
          "a clean product photo of [PRODUCT] on a soft gradient background, studio lighting, minimal shadows, e-commerce style",
          "a social media graphic announcing [ANNOUNCEMENT], bold typography space at the top, modern colorful background, room for text overlay",
          "a realistic photo of [SCENE], shot on a 50mm lens, natural lighting, shallow depth of field, photojournalism style"
        ]
      }
    ],
    "tips": [
      "Ask ChatGPT to revise the prompt itself if a result is close but not quite right — it can adjust its own generation prompt for you.",
      "Specify 'leave empty space for text' when making social graphics or banners you'll add copy to later.",
      "If text in the image comes out garbled, simplify to one short word or remove text requests entirely — it's still not fully reliable.",
      "For a product edit, compare lettering, fasteners and proportions with the reference at full resolution."
    ]
  },
  "stable-diffusion": {
    "toolName": "Stable Diffusion",
    "toolSlug": "stable-diffusion",
    "title": "Stable Diffusion prompts for composition and generation settings",
    "description": "Record the model and settings alongside each image. Negative prompts and sampler controls vary by interface.",
    "intro": "Record the model and settings alongside each image. Negative prompts and sampler controls vary by interface.",
    "sections": [
      {
        "title": "Photorealistic",
        "prompts": [
          "photo of [SUBJECT], 85mm lens, natural window lighting, shallow depth of field, ultra detailed, 8k, professional photography",
          "portrait of [SUBJECT], studio lighting, Rembrandt lighting setup, sharp focus on eyes, skin texture detail, DSLR photo"
        ]
      },
      {
        "title": "Illustration & Art Styles",
        "prompts": [
          "[SUBJECT], digital painting,  dramatic lighting, highly detailed, concept art",
          "[SUBJECT], watercolor painting, soft edges, paper texture, muted color palette, loose brushstrokes",
          "[SUBJECT], anime style, cel shaded, vibrant colors, clean lineart, studio quality"
        ]
      },
      {
        "title": "Negative Prompts (paste alongside any prompt above)",
        "prompts": [
          "blurry, low quality, distorted, deformed hands, extra fingers, watermark, text, signature, cropped, out of frame",
          "oversaturated, low contrast, jpeg artifacts, duplicate, mutated, bad anatomy, poorly drawn face"
        ]
      }
    ],
    "tips": [
      "Order matters: put the most important subject/style words first — later tokens carry less weight.",
      "Use a CFG scale around 7-9 for balanced prompt adherence; higher values overcook the image, lower values ignore your prompt.",
      "Pick a checkpoint/model suited to your style (photoreal vs anime vs illustration) — the same prompt varies hugely across models."
    ]
  },
  "jasper": {
    "toolName": "Jasper",
    "toolSlug": "jasper",
    "title": "Jasper prompts for campaign briefs and copy",
    "description": "Provide approved claims and a voice sample. Review every deadline, price and comparison before publishing.",
    "intro": "Provide approved claims and a voice sample. Review every deadline, price and comparison before publishing.",
    "sections": [
      {
        "title": "Ads & Social",
        "prompts": [
          "Using only [APPROVED FACTS], write three headlines for [AUDIENCE]. Lead with time saved, cost or convenience only when the facts support it. Keep each under 40 characters and name the evidence behind it.",
          "Write 5 Instagram captions for [POST TOPIC] in a [BRAND VOICE] tone, each under 150 characters with one relevant hashtag.",
          "Generate 3 Google Ads headline sets (3 headlines + 2 descriptions each) for [PRODUCT], focused on [KEY BENEFIT]."
        ]
      },
      {
        "title": "Email Campaigns",
        "prompts": [
          "Write a 3-email welcome sequence for new subscribers to [BRAND/PRODUCT]. Email 1: welcome + set expectations. Email 2: best content/social proof. Email 3: soft product pitch.",
          "Write a cart-abandonment email for [PRODUCT], friendly but urgent tone, one clear CTA, under 150 words."
        ]
      },
      {
        "title": "Landing Pages & Brand Voice",
        "prompts": [
          "Write landing page copy for [PRODUCT]: headline, subheadline, 3 benefit bullets, space for an approved customer quote, and a CTA button. Audience: [WHO]. Tone: [TONE].",
          "Analyze this sample of our writing and describe our brand voice in 5 adjectives plus 3 words/phrases we should avoid: [PASTE SAMPLE]"
        ]
      }
    ],
    "tips": [
      "Set up your Brand Voice profile first — every generation afterward stays more consistent without you re-explaining tone each time.",
      "Use Jasper's Chat mode for anything that needs back-and-forth refinement; templates are faster for one-shot, standard formats.",
      "Generate 3-5 variants per asset and pick the best rather than accepting the first result."
    ]
  },
  "copy-ai": {
    "toolName": "Copy.ai",
    "toolSlug": "copy-ai",
    "title": "Copy.ai prompts for sales messages and follow-ups",
    "description": "Anchor the message in one verifiable fact about the customer. Avoid invented familiarity.",
    "intro": "Anchor the message in one verifiable fact about the customer. Avoid invented familiarity.",
    "sections": [
      {
        "title": "Ad & Social Copy",
        "prompts": [
          "Write three opening lines for [BUYER] using [PUBLIC COMPANY UPDATE] and [OFFER]. Tie each to a specific need. Do not imply that we have met or that the buyer has already used our product.",
          "Write 5 tweet-length posts (under 280 characters) promoting [PRODUCT/OFFER] in a witty, conversational tone.",
          "Generate 5 LinkedIn post hooks (first line only) about [TOPIC] that describe a specific problem the reader recognizes."
        ]
      },
      {
        "title": "Email & Outreach",
        "prompts": [
          "Write a cold outreach email to [TARGET ROLE] about [PRODUCT/SERVICE]. Keep it under 100 words, one clear ask, no hard sell.",
          "Write 3 subject line options for an email announcing [ANNOUNCEMENT], mixing curiosity and directness."
        ]
      },
      {
        "title": "Product & Website Copy",
        "prompts": [
          "Write a product description for [PRODUCT] highlighting [TOP 3 FEATURES], for an e-commerce listing, under 100 words.",
          "Write 3 different taglines for [BRAND/PRODUCT] that capture [CORE VALUE PROPOSITION]."
        ]
      }
    ],
    "tips": [
      "Generate in bulk (5-10 variants) and pick — Copy.ai is optimized for volume, not single perfect outputs.",
      "Be specific about length constraints (character/word counts) — it follows numeric limits reasonably well when stated clearly.",
      "Use Workflows for repeatable, multi-step content jobs instead of re-prompting from scratch each time.",
      "Edit for your specific brand facts afterward — generated copy is a strong first draft, not final claims-checked copy."
    ]
  },
  "writesonic": {
    "toolName": "Writesonic",
    "toolSlug": "writesonic",
    "title": "Writesonic prompts for search content and source reviews",
    "description": "Start with the questions your readers ask. Check any proposed sources and examples before drafting.",
    "intro": "Start with the questions your readers ask. Check any proposed sources and examples before drafting.",
    "sections": [
      {
        "title": "SEO Articles",
        "prompts": [
          "Group [CUSTOMER QUESTIONS] about [TOPIC] by the decision the reader needs to make. Outline a page for the most frequent question using [SOURCES]. Flag unanswered questions and overlapping sections.",
          "Write a 1200-word article on '[TOPIC]' targeting the keyword '[KEYWORD]', for [AUDIENCE], with short paragraphs and a clear takeaway in the conclusion.",
          "Write 5 FAQ questions and answers about [TOPIC] to add to the bottom of an article, formatted for FAQ schema."
        ]
      },
      {
        "title": "Product & E-commerce Copy",
        "prompts": [
          "Write a product description for [PRODUCT] in [TONE] tone, highlighting [KEY FEATURES], under 120 words, ending with a soft CTA.",
          "Write 5 short bullet points for a product listing of [PRODUCT], focused on benefits over features."
        ]
      },
      {
        "title": "Ads & Landing Copy",
        "prompts": [
          "Write 5 Google Ads headlines (max 30 characters) and 2 descriptions (max 90 characters) for [PRODUCT/OFFER].",
          "Write a landing page headline and subheadline for [PRODUCT] targeting [AUDIENCE PAIN POINT]."
        ]
      }
    ],
    "tips": [
      "Feed it your target keyword explicitly in the prompt — Writesonic's strength is SEO structure, so give it something to optimize around.",
      "Use the outline-first, then full-draft two-step approach — better structure than asking for a finished article in one shot.",
      "Run output through a plagiarism/AI-detection check before publishing if that matters for your site's policies.",
      "Add real examples, data, or opinions by hand afterward — generated SEO content reads generic until you add first-hand specifics."
    ]
  },
  "otter-ai": {
    "toolName": "Otter.ai",
    "toolSlug": "otter-ai",
    "title": "Otter.ai prompts for meeting notes and follow-ups",
    "description": "Confirm recording permission first. Check speaker names and timestamps before assigning work.",
    "intro": "Confirm recording permission first. Check speaker names and timestamps before assigning work.",
    "sections": [
      {
        "title": "Otter AI Chat Prompts (post-meeting)",
        "prompts": [
          "From [TRANSCRIPT], list agreed actions with the speaker, deadline and timestamp. Put tentative suggestions in a separate list. Flag any commitment where the speaker is unclear.",
          "What decisions were made in this meeting, and were there any disagreements or open questions left unresolved?",
          "Extract every question that was asked during this meeting and whether it was answered.",
          "Write a short recap email for people who missed this meeting, in a friendly, concise tone, under 150 words."
        ]
      },
      {
        "title": "Using Transcripts for Content",
        "prompts": [
          "Pull the 5 most quotable or insightful moments from this transcript, with timestamps if available.",
          "Turn this interview transcript into a Q&A-style blog post, cleaning up filler words and false starts but keeping the speaker's voice."
        ]
      }
    ],
    "tips": [
      "Say names and technical terms clearly early in a meeting — Otter's speaker labels and vocabulary improve once it 'learns' unusual words in context.",
      "Use the AI Chat on a finished transcript rather than mid-meeting — it works best summarizing complete context, not partial live transcripts.",
      "Manually correct a few speaker labels early in long recurring meetings — it improves auto-labeling accuracy going forward.",
      "Export the clean summary immediately after a call while context is still fresh, rather than batching multiple meetings' cleanup later.",
      "Remove private names, contact details and confidential information before sharing source material."
    ]
  },
  "heygen": {
    "toolName": "HeyGen",
    "toolSlug": "heygen",
    "title": "HeyGen prompts for onboarding and product demos",
    "description": "Use short sentences and preview pronunciation. Only use voices and likenesses you have permission to reproduce.",
    "intro": "Use short sentences and preview pronunciation. Only use voices and likenesses you have permission to reproduce.",
    "sections": [
      {
        "title": "Training & Onboarding Scripts",
        "prompts": [
          "Your first task is [TASK]. Open [PAGE] and select [CONTROL]. You should see [RESULT]. If you see [ERROR] instead, check [SETTING] before trying again.",
          "Today we're covering [POLICY/PROCESS]. This matters because [WHY IT MATTERS]. Here's what you need to know: [KEY POINT 1], [KEY POINT 2], and [KEY POINT 3]. Questions? Reach out to [CONTACT]."
        ]
      },
      {
        "title": "Sales & Outreach Scripts",
        "prompts": [
          "Hi [NAME], I wanted to send you a quick personal video instead of another email. I noticed [PERSONALIZED OBSERVATION], and I think [PRODUCT] could help with [SPECIFIC BENEFIT]. Worth a quick chat?",
          "Thanks for signing up for [PRODUCT]! Here's a quick video to help you get the most out of your first week: [KEY TIP 1], [KEY TIP 2]. Reply to this if you have any questions."
        ]
      },
      {
        "title": "Product Demo Scripts",
        "prompts": [
          "Let me show you how [PRODUCT] solves [PROBLEM]. Here's the before: [PAIN POINT]. And here's how it works: [STEP-BY-STEP DEMO NARRATION]. The result: [OUTCOME]."
        ]
      }
    ],
    "tips": [
      "Use ellipses (...) and short sentences to create natural pauses — long run-on sentences make the avatar's pacing feel rushed.",
      "Record or type numbers, acronyms, and brand names exactly how they should sound spoken (e.g. spell out tricky pronunciations).",
      "Keep training/demo videos under 3-4 minutes; completion rates fall sharply on longer avatar videos.",
      "Match the avatar's tone to the script's formality — a casual script with a very formal avatar reads oddly."
    ]
  },
  "cursor": {
    "toolName": "Cursor",
    "toolSlug": "cursor",
    "title": "Cursor prompts for debugging and refactoring",
    "description": "Start with a reproducible failure and a clean branch. Ask for the smallest test that demonstrates the bug.",
    "intro": "Start with a reproducible failure and a clean branch. Ask for the smallest test that demonstrates the bug.",
    "sections": [
      {
        "title": "Debugging",
        "prompts": [
          "Reproduce [FAILURE] using [STEPS]. Identify the first unexpected result and point to the relevant file. Write a failing regression test before changing behavior. Propose the smallest fix and list the tests actually run.",
          "This function behaves unexpectedly: [DESCRIBE BEHAVIOR]. Trace the failing input to find where it diverges from what I expect."
        ]
      },
      {
        "title": "Refactoring & Codebase Questions",
        "prompts": [
          "@codebase How is [FEATURE/PATTERN] implemented across this project? List every file involved and how they connect.",
          "Refactor this function for readability without changing its behavior. Explain each change and why it's safer or clearer.",
          "Find all usages of [FUNCTION/COMPONENT] across the codebase using @codebase, then suggest the safest order to refactor them."
        ]
      },
      {
        "title": "Building New Features",
        "prompts": [
          "I want to add [FEATURE] to this project. Given the existing patterns in the relevant files, propose an implementation plan before writing code.",
          "Write a [LANGUAGE] function that [EXACT BEHAVIOR], matching the style and error-handling conventions already used in this file."
        ]
      }
    ],
    "tips": [
      "Ask for a plan before code on anything non-trivial; review the plan, then generate — catches wrong approaches before they cost time.",
      "Use inline edit (Cmd+K) for small, local changes and full chat for anything spanning multiple files.",
      "Review every diff before accepting — treat Cursor's output like a fast junior engineer's PR, not a finished commit."
    ]
  },
  "google-flow": {
    "toolName": "Google Flow",
    "toolSlug": "google-flow",
    "title": "Google Flow prompts for short video scenes",
    "description": "Describe the opening frame, one action and the final frame. Review continuity before joining multiple shots.",
    "intro": "Describe the opening frame, one action and the final frame. Review continuity before joining multiple shots.",
    "sections": [
      {
        "title": "Cinematic Realism",
        "prompts": [
          "Start close on rain collecting on [OBJECT]. The camera pulls back slowly to reveal [LOCATION]. A single drop falls from the lower edge just before the camera stops. Keep the light and weather constant.",
          "A close-up tracking shot following [SUBJECT] walking through [SETTING], shallow depth of field, natural lighting, handheld camera feel",
          "A static wide shot of [SCENE], soft morning fog, muted colors, slow subtle motion in the background, cinematic color grade"
        ]
      },
      {
        "title": "Stylized & Concept Clips",
        "prompts": [
          "A stop-motion style animation of [SUBJECT] doing [ACTION], claymation texture, warm studio lighting, playful tone",
          "A slow-motion shot of [SUBJECT/OBJECT], dramatic side lighting, dust particles in the air, high contrast, moody atmosphere"
        ]
      },
      {
        "title": "Product & Object Focus",
        "prompts": [
          "A 360-degree rotating shot of [PRODUCT] on a clean studio background, soft even lighting, subtle reflections, commercial style",
          "A macro shot of [OBJECT/TEXTURE], extreme close-up, shallow focus, soft natural light, satisfying visual detail"
        ]
      }
    ],
    "tips": [
      "For a first test, hold the camera still and move one object.",
      "Check the first and last frames side by side for changes in shape, clothing and light."
    ]
  },
  "gemini-notebook": {
    "toolName": "Gemini Notebook",
    "toolSlug": "gemini-notebook",
    "title": "Gemini Notebook prompts for source comparisons and study notes",
    "description": "Select the sources for this question. Open each citation and check that it supports the exact claim.",
    "intro": "Select the sources for this question. Open each citation and check that it supports the exact claim.",
    "sections": [
      {
        "title": "Summarizing Sources",
        "prompts": [
          "Compare [SOURCE A] and [SOURCE B] on [QUESTION]. List agreements and disagreements with citations to both sources. Identify where the authors use different definitions. Mark claims supported by only one source.",
          "What are the 3 main arguments across these documents, and where do the sources agree or disagree with each other?",
          "Give me a one-paragraph executive summary of these sources suitable for someone who hasn't read them."
        ]
      },
      {
        "title": "Study Guides & Learning",
        "prompts": [
          "Create a study guide from these sources: key terms with definitions, 5 potential exam questions, and a one-page summary.",
          "Explain [CONCEPT] from these sources as if teaching a beginner, using an example from the source material.",
          "Generate 10 quiz questions (with answers) based only on the uploaded sources."
        ]
      },
      {
        "title": "Research & Cross-Referencing",
        "prompts": [
          "Find every place across these sources that mentions [TOPIC], and summarize what each one says about it.",
          "What questions does this source material leave unanswered about [TOPIC]?"
        ]
      }
    ],
    "tips": [
      "Ask it to cite which source a claim came from — this is one of its biggest advantages over general-purpose chatbots.",
      "Use the Audio Overview feature for a spoken-conversation-style summary when you want to 'listen' to your notes instead of reading them.",
      "Keep notebooks scoped to one project or topic — mixing unrelated source sets makes answers less focused.",
      "When sources disagree, check their dates and sample definitions before combining the results.",
      "Remove private names, contact details and confidential information before sharing source material."
    ]
  },
  "ideogram": {
    "toolName": "Ideogram",
    "toolSlug": "ideogram",
    "title": "Ideogram prompts for posters and typography",
    "description": "Put the exact wording in quotation marks. Proofread every letter and number at full size before printing.",
    "intro": "Put the exact wording in quotation marks. Proofread every letter and number at full size before printing.",
    "sections": [
      {
        "title": "Text-in-Image (Logos, Posters, Signs)",
        "prompts": [
          "A minimalist poster design with the text \"[YOUR TEXT]\" in bold sans-serif font, centered, clean background, high contrast",
          "A logo design for a brand called \"[NAME]\", modern flat style, the brand name in a clean geometric font, simple icon beside it",
          "A vintage-style sign that reads \"[YOUR TEXT]\", weathered wood texture, warm lighting, hand-painted lettering look"
        ]
      },
      {
        "title": "Illustration & Design Styles",
        "prompts": [
          "[SUBJECT], flat vector illustration, bold colors, simple shapes, modern editorial style",
          "[SUBJECT], retro 1970s poster art style, warm color palette, grainy texture, bold typography-friendly composition"
        ]
      }
    ],
    "tips": [
      "Put the exact text you want rendered in quotation marks inside the prompt — this is what triggers Ideogram's text-rendering strength.",
      "Keep requested text short (a few words) — long sentences still degrade in legibility.",
      "Specify font style in words (bold sans-serif, script, geometric) since you can't pick an actual font file.",
      "Use it over other image generators specifically when the output needs to include real, readable words."
    ]
  },
  "krea": {
    "toolName": "Krea",
    "toolSlug": "krea",
    "title": "Krea prompts for canvas studies and retouching",
    "description": "Work from a clear silhouette. Compare enhanced details against the original to catch invented textures.",
    "intro": "Work from a clear silhouette. Compare enhanced details against the original to catch invented textures.",
    "sections": [
      {
        "title": "Real-Time Canvas Starters",
        "prompts": [
          "[SUBJECT] in three-quarter view on a warm gray surface, large soft light on the left, a narrow shadow below the base, one muted blue accent, clear space along the right edge.",
          "[SUBJECT], concept art style, dramatic lighting, painterly brush strokes",
          "[SCENE], isometric illustration, clean vector style, soft shadows, minimal color palette"
        ]
      },
      {
        "title": "Upscaling & Enhancement Prompts",
        "prompts": [
          "Enhance this image: increase detail and sharpness while preserving the original composition and colors",
          "Upscale and add realistic texture detail to [SUBJECT] without changing the overall style"
        ]
      }
    ],
    "tips": [
      "Use the real-time canvas to nudge the prompt in small increments rather than rewriting it fully each time — you'll converge faster.",
      "Sketch a rough shape on the canvas alongside your prompt when you care about composition, not just style.",
      "Krea's upscaler works best on images that are already reasonably clean — heavily flawed source images upscale their flaws too.",
      "Save prompt variations that work well; Krea's fast iteration makes it easy to lose track of which version you liked best."
    ]
  },
  "replit-ai": {
    "toolName": "Replit AI",
    "toolSlug": "replit-ai",
    "title": "Replit AI prompts for small apps and prototypes",
    "description": "Build one complete path with test data first. Set a spending limit before connecting paid services.",
    "intro": "Build one complete path with test data first. Set a spending limit before connecting paid services.",
    "sections": [
      {
        "title": "Scaffolding a New App",
        "prompts": [
          "Build a local prototype for [TASK]. Let a visitor create, edit and remove a sample record. Include an empty state, validation and an undo action. Use mock data and no paid APIs. Show how to test the main path.",
          "Create a landing page for [PRODUCT/IDEA] with a hero section, 3 feature blocks, and an email signup form. Keep the design clean and modern."
        ]
      },
      {
        "title": "Adding Features to Existing Projects",
        "prompts": [
          "Add [FEATURE] to this project. Match the existing code style and don't break any current functionality.",
          "Add user authentication (email/password) to this app, including a login and signup page."
        ]
      },
      {
        "title": "Debugging & Fixing",
        "prompts": [
          "This app throws this error when I [ACTION]: [PASTE ERROR]. Find the root cause and fix it.",
          "Review this project for bugs or edge cases I might have missed, and fix the most important ones."
        ]
      }
    ],
    "tips": [
      "Describe the core feature and any hard constraints (framework, data storage) up front — Agent mode fills in the rest, so vague constraints get vague results.",
      "Ask for one feature at a time on larger projects rather than a giant multi-feature request — easier to review and less likely to break something.",
      "Review the generated code before deploying, especially anything touching auth, payments, or user data.",
      "Use the chat to ask 'why' after a fix — understanding the change makes the next prompt more precise."
    ]
  },
  "bolt-new": {
    "toolName": "Bolt.new",
    "toolSlug": "bolt-new",
    "title": "Bolt.new prompts for browser app prototypes",
    "description": "Describe the first action and the visible result. Keep deployment and paid services out of the prototype.",
    "intro": "Describe the first action and the visible result. Keep deployment and paid services out of the prototype.",
    "sections": [
      {
        "title": "Full App Generation",
        "prompts": [
          "Build a single-page [APP] for [AUDIENCE] with sample data. The main action is [ACTION]. Show the empty, loading, success and error states. Keep it usable at 320 pixels wide and with a keyboard. Do not publish it.",
          "Create a simple [TYPE] dashboard with a sidebar nav, a main content area showing [DATA/METRICS], and a header with a search bar."
        ]
      },
      {
        "title": "Iterating on an Existing App",
        "prompts": [
          "Add a [FEATURE] to the current app. Keep the existing design system and don't change unrelated pages.",
          "Make the app responsive for mobile — the [SPECIFIC COMPONENT] currently breaks on small screens."
        ]
      },
      {
        "title": "Styling & Polish",
        "prompts": [
          "Improve the visual design of this app: better spacing, consistent typography, and a more polished color palette. Don't change functionality.",
          "Add loading states and empty states to every list/data view in this app."
        ]
      }
    ],
    "tips": [
      "Name your stack explicitly (React + Tailwind, etc.) — Bolt.new defaults to sensible choices but being specific avoids a mismatch with what you actually want.",
      "Make one clear change per prompt when iterating — bundling multiple unrelated asks increases the odds of an unwanted side effect.",
      "Ask it to explain what changed after each iteration if you're not reading the code yourself, so you know what to test.",
      "Export/download the project periodically once it's in good shape — treat each working checkpoint as a save point."
    ]
  },
  "v0-by-vercel": {
    "toolName": "V0 by Vercel",
    "toolSlug": "v0-by-vercel",
    "title": "V0 by Vercel prompts for interface components",
    "description": "Specify the content, responsive behavior and keyboard states before describing the styling.",
    "intro": "Specify the content, responsive behavior and keyboard states before describing the styling.",
    "sections": [
      {
        "title": "Components",
        "prompts": [
          "Build a three-plan comparison from [PLAN DATA]. Show currency, billing period and seat count beside each amount. On mobile keep each feature next to its value. Use visible focus rings and preserve the supplied prices.",
          "A responsive navbar with a logo on the left, nav links in the center, and a CTA button on the right. Include a mobile hamburger menu.",
          "A dashboard stat card showing a metric name, a large number, and a small trend indicator (up/down arrow with percentage)"
        ]
      },
      {
        "title": "Full Page Layouts",
        "prompts": [
          "A SaaS landing page with a hero section (headline, subheadline, CTA button), a 3-column features section, and a footer with links",
          "A login page with email/password fields, a 'remember me' checkbox, a forgot-password link, and a clean card-based layout"
        ]
      },
      {
        "title": "Refining Generated Components",
        "prompts": [
          "Make this component's spacing tighter and reduce the font sizes slightly so it feels more compact",
          "Convert this component to support a dark mode variant using Tailwind's dark: classes"
        ]
      }
    ],
    "tips": [
      "Describe the layout structure explicitly (columns, sections, order) — v0 follows structural instructions more reliably than vague style requests.",
      "Ask for Tailwind CSS explicitly if that's your stack; v0 defaults to it but stating it avoids ambiguity in edge cases.",
      "Generate a component, then refine in follow-up prompts rather than trying to describe every detail in the first prompt.",
      "Copy the generated code into your actual project and adjust for your design tokens — treat v0 output as a strong starting point, not final production code."
    ]
  },
  "sudowrite": {
    "toolName": "Sudowrite",
    "toolSlug": "sudowrite",
    "title": "Sudowrite prompts for fiction and scene revisions",
    "description": "Give the scene a point of view, a goal and something the narrator cannot know. Keep the final line in your own voice.",
    "intro": "Give the scene a point of view, a goal and something the narrator cannot know. Keep the final line in your own voice.",
    "sections": [
      {
        "title": "Continuing a Scene",
        "prompts": [
          "Continue [SCENE] for 180 words in the same tense and point of view. [CHARACTER] needs [OBJECTIVE] but cannot ask directly. Let one gesture reveal the conflict. End before either person explains it.",
          "Write the next 300 words of this scene, focusing on dialogue between [CHARACTER A] and [CHARACTER B] that reveals their conflict over [TOPIC]."
        ]
      },
      {
        "title": "Description & Sensory Detail",
        "prompts": [
          "Describe [SETTING] using vivid sensory detail (sight, sound, smell) in a way that reflects [CHARACTER]'s emotional state of [EMOTION].",
          "Rewrite this description to be more visceral and immersive, without changing the actual events."
        ]
      },
      {
        "title": "Character & Plot Development",
        "prompts": [
          "Brainstorm 5 possible motivations for why [CHARACTER] would do [ACTION], ranging from sympathetic to villainous.",
          "Give me 3 different ways this chapter could end, each implying a different direction for the next chapter."
        ]
      }
    ],
    "tips": [
      "Feed it your actual manuscript text as context — Sudowrite's Story Engine matches your existing voice far better when it can read what you've already written.",
      "Use Describe for sensory detail specifically; use Write/Continue for plot and dialogue — they're tuned for different jobs.",
      "Ask for options (3-5 variants) on character motivation or plot direction rather than a single answer — better for brainstorming than a final draft."
    ]
  }
};
export const PROMPT_SLUGS = Object.keys(PROMPT_LIBS);
