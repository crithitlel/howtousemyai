// Tool dossier dataset + shared helpers. Plain (non-client) module so it can be
// imported by both the server route (generateStaticParams/Metadata) and the
// client profile component.

export interface ToolData {
  name: string;
  domain: string;
  icon: string;
  pricing: "Free" | "Freemium" | "Paid";
  category: string;
  shortDescription: string;
  fullDescription: string;
  bestFor: string[];
  steps: [string, string, string];
  url: string;
  /** Optional deep-content fields — unique editorial text that lifts pages past
      Google's thin-content filter. Rendered on the dossier page when present. */
  tips?: string[];
  faqs?: { q: string; a: string }[];
}

export const TOOLS_DATA: ToolData[] = [
  {
    "name": "ChatGPT",
    "domain": "openai.com",
    "icon": "💬",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "Draft, revise, analyze files and test ideas in a conversation.",
    "fullDescription": "Try giving ChatGPT a document and a specific reader. For a project handoff, ask it to separate decisions, unresolved questions and next steps. Compare names and dates against the source.",
    "bestFor": [
      "Blog posts and long-form articles",
      "Email drafting and proofreading",
      "Brainstorming and ideation",
      "Research summaries and Q&A"
    ],
    "steps": [
      "Open chatgpt.com. Remove confidential information from your notes.",
      "Paste the notes and ask for a handoff with a named owner and deadline for each task.",
      "Check every owner and date. Ask it to mark missing details as unknown."
    ],
    "url": "https://chatgpt.com",
    "tips": [
      "For a summary, ask for the sentence that supports each conclusion.",
      "For a rewrite, specify the facts and names that must remain unchanged."
    ],
    "faqs": [
      {
        "q": "Does ChatGPT know current events?",
        "a": "Only when it uses web browsing, which it can do on request or automatically for time-sensitive questions. Without browsing, its built-in knowledge has a training cutoff and can be months out of date."
      }
    ]
  },
  {
    "name": "Claude",
    "domain": "anthropic.com",
    "icon": "🤖",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "Compare documents, revise long drafts and review code against a brief.",
    "fullDescription": "Give Claude two versions of a document and ask which edits change an obligation, deadline or cost. Request the exact passage from each version so you can check the interpretation.",
    "bestFor": [
      "Long documents and reports",
      "Nuanced, careful writing",
      "Complex reasoning tasks",
      "Research summaries"
    ],
    "steps": [
      "Visit claude.ai and sign in with Google or email.",
      "Paste your outline or context and describe your tone and audience.",
      "Use follow-up messages to refine individual sections."
    ],
    "url": "https://claude.ai",
    "tips": [
      "Separate the two versions with clear headings. Ask for a table with the original clause, revision and likely consequence.",
      "Use a project for a recurring task with shared reference material. Check permissions first."
    ],
    "faqs": [
      {
        "q": "How is Claude different from ChatGPT?",
        "a": "Both are top-tier general assistants. Claude is often preferred for long documents, careful nuanced writing, and coding, while ChatGPT has a broader consumer feature set (image generation, voice mode, plugins). Many professionals use both and pick per task."
      },
      {
        "q": "Can Claude write and debug code?",
        "a": "Yes, coding is one of Claude's strongest areas — it can write, explain, review, and debug code across most languages, and its long context window lets it work with large files."
      }
    ]
  },
  {
    "name": "Jasper",
    "domain": "jasper.ai",
    "icon": "✍️",
    "pricing": "Paid",
    "category": "Writing",
    "shortDescription": "Create campaign drafts that follow brand and product guidelines.",
    "fullDescription": "Use an approved description and a brand sample to draft campaign variants. Review pricing, claims and disclaimers against the original brief.",
    "bestFor": [
      "Marketing copy and ads",
      "Product descriptions at scale",
      "Content briefs and SEO articles",
      "Brand-consistent writing"
    ],
    "steps": [
      "Sign in at jasper.ai and set up your brand voice.",
      "Choose a template, Blog Post, Ad Copy, Product Description, etc.",
      "Generate, review, and export content directly to your CMS."
    ],
    "url": "https://jasper.ai",
    "tips": [
      "Set up Brand Voice before anything else — feed it your existing copy so every output matches how your company actually sounds.",
      "Use campaigns to generate a whole asset set (blog, ads, emails, social) from one brief instead of prompting piece by piece.",
      "Jasper shines for marketing formats; for deep technical or long analytical writing, a general assistant is usually better."
    ],
    "faqs": [
      {
        "q": "Is Jasper worth it over ChatGPT for marketing?",
        "a": "If you're a marketing team producing branded content at volume, yes — brand voice controls, templates, campaigns, and team workflows are things general chatbots don't do well. For solo occasional writing, ChatGPT or Claude is cheaper."
      },
      {
        "q": "Can Jasper write SEO content?",
        "a": "Yes — it has SEO mode and integrates with Surfer SEO so drafts can be optimized against real keyword data as they're written."
      }
    ]
  },
  {
    "name": "Copy.ai",
    "domain": "copy.ai",
    "icon": "📣",
    "pricing": "Paid",
    "category": "Writing",
    "shortDescription": "Organize repeatable sales and marketing tasks such as account research and outreach.",
    "fullDescription": "Copy.ai is a workflow-driven AI platform focused on marketing copy. It generates multiple variants of ad copy, email sequences, and social captions, letting you A/B test ideas quickly without a full copywriting team.",
    "bestFor": [
      "Ad copy for Facebook and Google",
      "Email nurture sequences",
      "Social media captions",
      "Multiple copy variants for testing"
    ],
    "steps": [
      "Sign in at copy.ai.",
      "Choose a workflow, Blog Post Wizard, Ad Copy, Email Sequence, etc.",
      "Enter your product or topic and generate multiple variants to choose from."
    ],
    "url": "https://copy.ai",
    "tips": [
      "Start from a Workflow, not a blank box — Copy.ai's prebuilt workflows (blog, sales email, LinkedIn post) beat one-off prompts for consistent output.",
      "Feed it your own examples: paste two or three of your best past posts so the tone matches your brand instead of generic marketing-speak.",
      "Use it for volume and first drafts; always human-edit the final — AI marketing copy reads generic until you add specifics and a real hook."
    ],
    "faqs": [
      {
        "q": "What is Copy.ai best at?",
        "a": "Short-form marketing copy at volume: ad variations, product descriptions, email subject lines, and social captions where you want many options fast."
      }
    ]
  },
  {
    "name": "Grammarly",
    "domain": "grammarly.com",
    "icon": "📝",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "Check spelling, phrasing and tone in supported editors.",
    "fullDescription": "Grammarly is the most widely used writing assistant, running as a browser extension and desktop app that checks grammar, spelling, style, and tone across every platform, from Gmail to Google Docs to Slack.",
    "bestFor": [
      "Emails and professional documents",
      "Grammar and spelling fixes",
      "Tone adjustment for different audiences",
      "Academic and business writing"
    ],
    "steps": [
      "Open a draft in a supported editor and select the audience.",
      "Review each proposed change beside the original sentence.",
      "Read the revised version aloud. Restore any wording that changes the meaning."
    ],
    "url": "https://grammarly.com",
    "tips": [
      "Install the browser extension — the real value is corrections appearing everywhere you type (email, docs, social), not the web editor.",
      "Set your goals per document (audience, formality, intent) — suggestions change meaningfully based on these.",
      "Don't accept every suggestion: Grammarly optimizes for clarity and convention, which can flatten a distinctive voice.",
      "The tone detector is excellent for emails — check it before sending anything sensitive."
    ],
    "faqs": [
      {
        "q": "Is the free version of Grammarly enough?",
        "a": "For catching typos, grammar errors, and basic punctuation, yes. Premium adds sentence rewrites, tone adjustment, plagiarism checks, and vocabulary suggestions — worth it if you write professionally every day."
      },
      {
        "q": "Does Grammarly work in Google Docs and Word?",
        "a": "Yes — via the browser extension for Google Docs and a dedicated add-in for Microsoft Word and Outlook, plus desktop and mobile apps."
      },
      {
        "q": "Does Grammarly store what I type?",
        "a": "Text is processed on Grammarly's servers to generate suggestions, and the company states it doesn't sell your data. For highly confidential text, check your organization's policy before using any cloud writing tool."
      }
    ]
  },
  {
    "name": "Writesonic",
    "domain": "writesonic.com",
    "icon": "🖊️",
    "pricing": "Paid",
    "category": "Writing",
    "shortDescription": "Track how a brand appears in AI search and plan content updates.",
    "fullDescription": "Use a small set of buyer questions to check how a product is described in search answers. Verify each cited page before deciding what to change.",
    "bestFor": [
      "AI search visibility",
      "Source audits",
      "Content planning"
    ],
    "steps": [
      "Choose a product and three questions a buyer might ask.",
      "Review the sources cited for those questions.",
      "Correct outdated facts on your own pages and check again later."
    ],
    "url": "https://writesonic.com",
    "tips": [
      "Use the AI Article Writer for long-form and always add your own facts, stats, and examples — it's a draft engine, not a final author.",
      "Its SEO and fact-checking features (via built-in web access) reduce hallucination versus a plain generator — still verify claims.",
      "Set brand voice with sample text so output stops sounding generic.",
      "Chatsonic is the ChatGPT-style side; use it for research and outlines, then switch to the article tools for drafting."
    ],
    "faqs": [
      {
        "q": "Writesonic vs Jasper vs Copy.ai?",
        "a": "Writesonic sits between them: cheaper than Jasper, more long-form/SEO-focused than Copy.ai. If SEO articles are your main use case, it's a strong value pick."
      },
      {
        "q": "Is Writesonic content good for SEO?",
        "a": "It can produce SEO-structured drafts with keywords and headings, but ranking still requires human editing, real expertise, and quality — don't publish raw output."
      }
    ]
  },
  {
    "name": "Quillbot",
    "domain": "quillbot.com",
    "icon": "🔄",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "AI paraphrasing and summarizing tool.",
    "fullDescription": "Quillbot is the leading AI paraphrasing tool, helping writers reword sentences, summarize long documents, and improve clarity. It offers multiple paraphrase modes from Standard to Creative, and integrates directly with Google Docs and Word.",
    "bestFor": [
      "Paraphrasing to avoid repetition",
      "Summarizing long documents",
      "Academic rewriting",
      "Improving sentence clarity"
    ],
    "steps": [
      "Go to quillbot.com, no account needed for basic use.",
      "Paste your text and choose a paraphrase mode (Standard, Fluency, Creative, etc.).",
      "Click Paraphrase and review the rewritten text, adjusting synonyms as needed."
    ],
    "tips": [
      "Paraphrase in Standard mode first, then re-run tricky sentences in Fluency mode — chaining modes beats cranking the synonym slider to max.",
      "Keep the synonym slider at 2-3; higher settings produce thesaurus-soup that reads worse than the original.",
      "Use the Chrome extension inside Gmail and Google Docs — the in-place rewrite is where Quillbot saves real time.",
      "The Summarizer's 'Key Sentences' mode is more faithful than 'Paragraph' mode for research notes — it extracts rather than rewrites.",
      "Run Grammar Check after paraphrasing, not before — paraphrasing can introduce agreement errors it will then catch."
    ],
    "faqs": [
      {
        "q": "Does Quillbot count as plagiarism?",
        "a": "Paraphrasing someone else's work without citation is still plagiarism, tool or not. Quillbot is legitimate for rewriting your own drafts, improving clarity, and avoiding repetition — cite sources regardless."
      },
      {
        "q": "Quillbot vs Grammarly?",
        "a": "Grammarly is a proofreader (grammar, tone, clarity suggestions); Quillbot is a rewriter (paraphrasing, summarizing). Writers who rework a lot of text keep both — they solve different problems."
      }
    ],
    "url": "https://quillbot.com"
  },
  {
    "name": "Sudowrite",
    "domain": "sudowrite.com",
    "icon": "📖",
    "pricing": "Paid",
    "category": "Writing",
    "shortDescription": "AI writing tool for fiction and creative writing.",
    "fullDescription": "Sudowrite is purpose-built for fiction writers, novelists, screenwriters, and storytellers. It helps you brainstorm plot twists, write vivid descriptions, develop characters, and beat writer's block with tools designed for creative narrative work.",
    "bestFor": [
      "Novel writing and long-form fiction",
      "Character development",
      "Plot brainstorming",
      "Overcoming writer's block"
    ],
    "steps": [
      "Sign up at sudowrite.com and start a new project.",
      "Paste your existing writing or start fresh, Sudowrite reads your style.",
      "Use tools like Describe, Brainstorm, or Write to expand your story."
    ],
    "url": "https://sudowrite.com",
    "tips": [
      "Use Describe to spin up sensory detail for a scene, then keep only the lines that match your voice — treat it as raw material, not final prose.",
      "The Story Bible is the real power feature: fill in characters, worldbuilding, and outline so generations stay consistent across chapters.",
      "Write in short bursts and use Continue sparingly; longer AI runs drift from your style faster than short, steered ones.",
      "Canvas/Brainstorm is best for unblocking — dump twenty plot directions, pick one, then write it yourself."
    ],
    "faqs": [
      {
        "q": "Is Sudowrite good for fiction?",
        "a": "Yes — it's built specifically for novelists and creative writers, with tools for description, dialogue, and long-form consistency rather than generic marketing copy."
      },
      {
        "q": "Does Sudowrite own what I write?",
        "a": "No. You retain rights to your work; Sudowrite is a writing assistant, not a publisher. Always review current terms for specifics."
      }
    ]
  },
  {
    "name": "Hemingway Editor",
    "domain": "hemingwayapp.com",
    "icon": "✂️",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "Find dense sentences, passive constructions and passages that may slow readers down.",
    "fullDescription": "The Hemingway Editor highlights complex sentences, passive voice, adverbs, and readability issues, pushing you toward cleaner, bolder prose. It gives each piece a readability grade and works entirely in the browser for free.",
    "bestFor": [
      "Simplifying dense writing",
      "Improving readability scores",
      "Removing filler words and passive voice",
      "Blog posts and content marketing"
    ],
    "steps": [
      "Go to hemingwayapp.com, no account needed.",
      "Paste your text and review the color-coded highlights.",
      "Fix red (very hard) and yellow (hard) sentences, then check the readability grade."
    ],
    "url": "https://hemingwayapp.com",
    "tips": [
      "Aim for grade 6-8 readability for web content — highlighted yellow/red sentences are where readers bounce.",
      "Don't chase zero highlights: some long sentences are fine. Fix the red ones; judge the yellow ones.",
      "Draft elsewhere, edit in Hemingway — it's a polishing tool, and writing directly in it encourages choppy prose."
    ],
    "faqs": [
      {
        "q": "What do the highlight colors mean?",
        "a": "Yellow = long/complex sentence (consider splitting); red = very hard to read; purple = simpler word available; blue = adverb; green = passive voice. The grade level estimates schooling needed to follow your text."
      },
      {
        "q": "Hemingway vs Grammarly?",
        "a": "They're complements: Grammarly fixes correctness (grammar, spelling, tone); Hemingway fixes readability (sentence length, complexity). Blog editors commonly run both passes."
      }
    ]
  },
  {
    "name": "Wordtune",
    "domain": "wordtune.com",
    "icon": "🎯",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "Compare alternative phrasings for a sentence or paragraph.",
    "fullDescription": "Wordtune rewrites sentences in real time, offering alternatives that are more casual, formal, concise, or expanded, perfect for non-native English speakers or anyone who wants to punch up their writing without changing the meaning.",
    "bestFor": [
      "Rewriting awkward sentences",
      "Adjusting formality level",
      "Non-native English improvement",
      "Email and message polish"
    ],
    "steps": [
      "Install the Wordtune extension at wordtune.com.",
      "Highlight any sentence in your document or email.",
      "Choose from suggested rewrites, casual, formal, shorter, or longer."
    ],
    "tips": [
      "Use the Shorten action aggressively — Wordtune's tightening of flabby sentences is its single best trick, better than its expansions.",
      "Highlight one sentence at a time; Wordtune rewrites sentence-by-sentence and quality drops when you select whole paragraphs.",
      "The 'Casual' and 'Formal' toggles are perfect for email code-switching — draft once, shift register to match the recipient.",
      "Spices (continue writing, add example, add counterargument) turn Wordtune into a light drafting tool, not just a rewriter.",
      "Install the browser extension — Wordtune inside Gmail, Notion, and LinkedIn is where it beats opening a separate editor."
    ],
    "faqs": [
      {
        "q": "Wordtune vs Grammarly?",
        "a": "Grammarly fixes what's wrong; Wordtune offers alternative ways to say what's already correct. Grammarly is a safety net, Wordtune is a style coach — many writers run both extensions."
      },
      {
        "q": "Does Wordtune work for non-native English speakers?",
        "a": "It's one of the best tools for exactly that — it suggests natural phrasings a fluent speaker would use, which teaches idiom over time rather than just correcting mistakes."
      }
    ],
    "url": "https://wordtune.com"
  },
  {
    "name": "Anyword",
    "domain": "anyword.com",
    "icon": "📊",
    "pricing": "Paid",
    "category": "Writing",
    "shortDescription": "AI copywriting with performance predictions.",
    "fullDescription": "Anyword combines AI copywriting with predictive performance scoring, each piece of copy gets a score predicting its click-through and conversion rate based on audience data, making it a powerful tool for performance marketers.",
    "bestFor": [
      "High-converting ad copy",
      "Email subject lines",
      "Landing page optimization",
      "Performance marketing teams"
    ],
    "steps": [
      "Sign up at anyword.com and connect your ad accounts.",
      "Choose your copy type and target audience.",
      "Generate variants and sort by predicted performance score."
    ],
    "url": "https://anyword.com",
    "tips": [
      "Set up your brand voice and target audience first — Anyword's predictions are only useful when it knows who you're writing for.",
      "Lean on the Predictive Performance Score to A/B ideas before you spend ad budget, not as gospel — treat it as a ranked shortlist.",
      "Use Data-Driven Templates for the format (ad, email subject, landing headline); rewrite the winner in your own words to avoid generic phrasing.",
      "Feed it a top-performing past post as a reference so it matches what already works for you."
    ],
    "faqs": [
      {
        "q": "What makes Anyword different?",
        "a": "Its performance prediction score estimates how copy will perform before you publish, aimed at marketers running paid and email campaigns."
      },
      {
        "q": "Who is Anyword best for?",
        "a": "Performance marketers and copywriters who write high volumes of ads, emails, and landing pages and want data to pick between variants."
      }
    ]
  },
  {
    "name": "Midjourney",
    "domain": "midjourney.com",
    "icon": "🎨",
    "pricing": "Paid",
    "category": "Image Generation",
    "shortDescription": "Explore visual directions for a scene, illustration or concept design.",
    "fullDescription": "Make a small set of compositions first. Pick the one with the clearest silhouette, then refine the lighting or framing without changing the subject.",
    "bestFor": [
      "Concept art and illustrations",
      "Editorial and marketing visuals",
      "Brand imagery and mood boards",
      "Fine art and experimental images"
    ],
    "steps": [
      "Open the Create page on midjourney.com and check your plan.",
      "Write a short description of the subject, setting and light. Put parameters such as --ar 3:2 at the end.",
      "Compare the variations at thumbnail size before refining one image."
    ],
    "url": "https://midjourney.com",
    "tips": [
      "Describe the image like a photo/art brief: subject, style, lighting, mood, lens — \"cinematic photo, golden hour, 35mm\" beats vague adjectives.",
      "Use --ar to set aspect ratio (16:9 for thumbnails, 2:3 for posters) instead of cropping afterwards.",
      "Iterate with variations on your best result rather than rewriting the prompt from scratch each time.",
      "Study the community feed — reverse-engineering prompts from images you like is the fastest way to learn."
    ],
    "faqs": [
      {
        "q": "Do I still need Discord to use Midjourney?",
        "a": "No — Midjourney now has a full web app at midjourney.com where you can generate, organize, and edit images. Discord remains available and is still where much of the community lives."
      }
    ]
  },
  {
    "name": "ChatGPT Images",
    "domain": "chatgpt.com",
    "icon": "🖼️",
    "pricing": "Freemium",
    "category": "Image Generation",
    "shortDescription": "Create illustrations or try photo editing in ChatGPT with a written brief or a reference image.",
    "fullDescription": "For product edits, separate what may change from what must stay fixed. Compare logos, small print and proportions with the original.",
    "bestFor": [
      "Product mockups",
      "Editorial illustrations",
      "Image edits"
    ],
    "steps": [
      "Open ChatGPT and describe the intended format and audience.",
      "Specify the subject, lighting and where to leave space for text.",
      "Request one change at a time and inspect small details at full size."
    ],
    "url": "https://chatgpt.com"
  },
  {
    "name": "Adobe Firefly",
    "domain": "adobe.com",
    "icon": "🔥",
    "pricing": "Freemium",
    "category": "Design",
    "shortDescription": "Commercially safe AI image generation built into Adobe tools.",
    "fullDescription": "Adobe Firefly is trained exclusively on licensed Adobe Stock images, making it the only major AI image generator that is completely commercially safe. It integrates natively into Photoshop, Illustrator, and Express for seamless professional workflows.",
    "bestFor": [
      "Commercial-safe image generation",
      "Product photography backgrounds",
      "Design asset creation",
      "Integration with Adobe Creative Cloud"
    ],
    "steps": [
      "Go to firefly.adobe.com and sign in with a free Adobe ID.",
      "Enter a prompt and adjust style, color, and composition sliders.",
      "Open in Photoshop to edit further, or download directly."
    ],
    "tips": [
      "Use Generative Fill inside Photoshop rather than the Firefly web app for real work — selection + fill beats prompt-only generation for editing photos.",
      "Reference images drive style: upload a composition or style reference in the web app to steer results far more precisely than adjectives can.",
      "Generate at the highest resolution offered and downscale yourself — Firefly's upscaling is weaker than its native generation.",
      "Text Effects (firefly.adobe.com) makes styled typography ('letters made of moss') that drops straight into Express and Photoshop with transparency."
    ],
    "faqs": [
      {
        "q": "Firefly vs Midjourney?",
        "a": "Midjourney generates more striking standalone art; Firefly integrates into Photoshop/Illustrator workflows and is legally safer for client work. Agencies often use both: Midjourney to explore, Firefly to ship."
      }
    ],
    "url": "https://firefly.adobe.com"
  },
  {
    "name": "Stable Diffusion",
    "domain": "stability.ai",
    "icon": "⚡",
    "pricing": "Freemium",
    "category": "Image Generation",
    "shortDescription": "Generate images with a choice of model weights, interfaces and hosting options.",
    "fullDescription": "Stable Diffusion is a family of image models. Hardware requirements, usage terms and editing controls vary with the model and interface.",
    "bestFor": [
      "Local image workflows",
      "Controlled comparisons with a fixed seed",
      "Iterative image editing"
    ],
    "steps": [
      "Choose a model and interface that fit your hardware and license requirements.",
      "Describe the subject and lighting, then generate a small test image.",
      "Record the seed and settings. Change one setting at a time to compare the result."
    ],
    "tips": [
      "Start with a hosted UI (DreamStudio, Leonardo, or Tensor.art) before installing locally — you'll learn prompting without fighting Python environments.",
      "Negative prompts do half the work: 'blurry, extra fingers, watermark, low quality' in the negative field fixes most common defects.",
      "Learn one workflow deeply — SDXL for quality, SD 1.5 + LoRAs for styles and characters. Hopping between models resets your learning curve.",
      "Fix faces and hands with inpainting instead of re-rolling the whole image — mask the area and regenerate just that region.",
      "Lock the seed once composition is right, then vary only the prompt details — that's how you iterate without losing a good layout."
    ],
    "url": "https://stability.ai/stable-image"
  },
  {
    "name": "Leonardo.ai",
    "domain": "leonardo.ai",
    "icon": "🎭",
    "pricing": "Freemium",
    "category": "Image Generation",
    "shortDescription": "Fine-tuned image generation for game art and product design.",
    "fullDescription": "Leonardo.ai offers a platform for fine-tuned image generation with a focus on game assets, characters, and product design. It provides pre-trained models for specific styles plus a canvas tool for detailed editing.",
    "bestFor": [
      "Game art and character design",
      "Product visualization",
      "Consistent character generation",
      "Style-specific fine-tuned outputs"
    ],
    "steps": [
      "Create an account at leonardo.ai and select a fine-tuned model.",
      "Write your prompt and set image dimensions and style.",
      "Use the Canvas tool to edit specific areas or generate variations."
    ],
    "url": "https://leonardo.ai",
    "tips": [
      "Use the model finder — Leonardo hosts many fine-tuned models, and picking the right one (photoreal, anime, game art) matters more than the prompt.",
      "Image Guidance lets you upload a reference for pose or composition control that pure text prompts can't achieve.",
      "The free daily token allowance refreshes each day — space out experiments instead of burning it in one session.",
      "Upscale and 'Alchemy' add detail but cost more tokens; generate cheap drafts first, then upscale only the keepers."
    ]
  },
  {
    "name": "Canva AI",
    "domain": "canva.com",
    "icon": "🖌️",
    "pricing": "Freemium",
    "category": "Design",
    "shortDescription": "Design platform with AI image generation built in.",
    "fullDescription": "Canva AI integrates powerful image generation directly into Canva's design platform, letting you create images, remove backgrounds, expand images, and generate entire design layouts with AI, all without leaving your design workflow.",
    "bestFor": [
      "Social media graphics",
      "Presentations and documents",
      "Marketing materials",
      "Non-designers who need great visuals"
    ],
    "steps": [
      "Go to canva.com and open or create a design.",
      "Click 'Apps' and choose 'Text to Image' to generate images with AI.",
      "Insert generated images directly into your design and customize."
    ],
    "tips": [
      "Magic Studio lives inside your existing designs — select an element first, then invoke Magic Edit/Grab; it works on selections, not whole canvases.",
      "Use Magic Switch to resize one design into every format (post, story, banner, deck) in one click instead of rebuilding layouts.",
      "Magic Write inherits your Brand Kit voice if you set it up — define brand voice once and every generated caption stays on-brand.",
      "Try a cutout against dark and light backgrounds. Check hair, shadows and transparent edges before export.",
      "Generate images with Magic Media directly at the size of the frame you're filling — it avoids ugly crops and upscaling artifacts."
    ],
    "faqs": [
      {
        "q": "Can Canva AI replace Photoshop?",
        "a": "For social graphics, presentations, and marketing assets — largely yes, and it's far faster to learn. For print-grade retouching, compositing, and RAW workflows, Photoshop still wins."
      }
    ],
    "url": "https://canva.com"
  },
  {
    "name": "Ideogram",
    "domain": "ideogram.ai",
    "icon": "🔤",
    "pricing": "Freemium",
    "category": "Image Generation",
    "shortDescription": "AI image generator great for text in images.",
    "fullDescription": "Ideogram specializes in generating images with accurate, readable text rendered inside them, a major weakness of most AI image tools. It's ideal for creating posters, logos, signs, and any image where typography matters.",
    "bestFor": [
      "Images with text overlays",
      "Poster and sign design",
      "Logo concepts",
      "Typography-focused visuals"
    ],
    "steps": [
      "Go to ideogram.ai and sign in.",
      "Describe your image and include any text you want rendered, put it in quotes.",
      "Choose a style (realistic, design, 3D) and generate."
    ],
    "url": "https://ideogram.ai",
    "tips": [
      "Ideogram's specialty is text inside images — logos, posters, T-shirt designs. Put the exact words in quotes in your prompt.",
      "Use Magic Prompt (on by default) to auto-expand short prompts; turn it off when you need literal, precise control.",
      "Generate in the aspect ratio you'll actually use — text placement composes around the canvas shape, and cropping after ruins it."
    ],
    "faqs": [
      {
        "q": "What is Ideogram best at?",
        "a": "Rendering legible text inside images — logos, posters, signage, merch mockups. It beats Midjourney and Stable Diffusion at typography, which historically was AI image generation's weakest spot."
      }
    ]
  },
  {
    "name": "Remove.bg",
    "domain": "remove.bg",
    "icon": "✂️",
    "pricing": "Freemium",
    "category": "Design",
    "shortDescription": "Remove image backgrounds instantly with AI.",
    "fullDescription": "Remove.bg uses AI to remove image backgrounds in seconds with exceptional edge accuracy, hair, fur, and complex shapes included. It's the fastest way to create transparent PNGs for product photos, headshots, and design work.",
    "bestFor": [
      "Product photography backgrounds",
      "Headshot and portrait cutouts",
      "Design asset preparation",
      "E-commerce product images"
    ],
    "steps": [
      "Go to remove.bg and upload your image, no account needed for one-off use.",
      "The AI removes the background automatically in about 5 seconds.",
      "Download the transparent PNG or add a new background color/image."
    ],
    "url": "https://remove.bg",
    "tips": [
      "For tricky edges like hair or fur, upload the highest-resolution image you have — small images give the model less to work with.",
      "Use the editor after auto-removal to brush back or erase areas the AI missed rather than re-uploading.",
      "Batch-process via the API or desktop app if you're clearing backgrounds for a whole product catalog.",
      "Export as PNG to keep transparency; only flatten to JPG once you've placed it on a new background."
    ],
    "faqs": [
      {
        "q": "What is Remove.bg best for?",
        "a": "Instantly cutting out people, products, and objects from photos — ideal for e-commerce listings, thumbnails, and design mockups."
      },
      {
        "q": "Does it work on any image?",
        "a": "It works best on clear subject-vs-background contrast; busy or low-contrast scenes may need manual cleanup in the editor."
      }
    ]
  },
  {
    "name": "Clipdrop",
    "domain": "clipdrop.co",
    "icon": "📷",
    "pricing": "Freemium",
    "category": "Design",
    "shortDescription": "Remove backgrounds, relight a photo or clean up unwanted objects.",
    "fullDescription": "For a product cutout, use an image with clear edges. Inspect hair, transparent objects and shadows against both dark and light backgrounds before export.",
    "bestFor": [
      "Image background removal and replacement",
      "Photo relighting and enhancement",
      "Image upscaling",
      "Quick AI-powered edits"
    ],
    "steps": [
      "Go to clipdrop.co and choose the tool you need.",
      "Upload your image and let the AI process it automatically.",
      "Download the result or chain multiple tools together."
    ],
    "url": "https://clipdrop.co",
    "tips": [
      "Use Cleanup to remove unwanted objects — brush loosely over the whole object plus a little margin for the best fill.",
      "Relight is Clipdrop's standout tool for product shots; add a virtual light source to fake a studio look.",
      "Chain tools: remove background, then upscale, then relight, rather than expecting one pass to do everything.",
      "For text-to-image, keep prompts concise and iterate — Stable Diffusion under the hood rewards specific, uncluttered descriptions."
    ]
  },
  {
    "name": "GitHub Copilot",
    "domain": "github.com",
    "icon": "💻",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "AI pair programmer that suggests code completions in real time.",
    "fullDescription": "GitHub Copilot is the most widely adopted AI coding assistant, trained on billions of lines of public code. It suggests entire functions, generates boilerplate, and completes code inline as you type in VS Code, JetBrains, and other IDEs.",
    "bestFor": [
      "Everyday code completion",
      "Boilerplate and repetitive code",
      "Learning new languages",
      "Documentation and comments"
    ],
    "steps": [
      "Install the GitHub Copilot extension in VS Code from the marketplace.",
      "Start typing a comment describing what you want the function to do.",
      "Press Tab to accept the suggestion or cycle through alternatives with Alt+]."
    ],
    "url": "https://github.com/features/copilot",
    "tips": [
      "Write a clear comment describing what the next function should do — Copilot's suggestions are only as good as the surrounding context.",
      "Use Copilot Chat to explain unfamiliar code or errors instead of tab-completions only; it's the more powerful half of the product.",
      "Review every suggestion like a code review — Copilot confidently produces plausible-looking bugs, especially around edge cases.",
      "Open related files in your editor; Copilot reads open tabs for context and suggestions improve noticeably."
    ],
    "faqs": [
      {
        "q": "Which editors does Copilot support?",
        "a": "VS Code, Visual Studio, JetBrains IDEs, Neovim, and Xcode, plus GitHub.com itself — with the deepest integration in VS Code."
      }
    ]
  },
  {
    "name": "Cursor",
    "domain": "cursor.sh",
    "icon": "⌨️",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Explore a codebase, plan edits and review changes in an AI coding editor.",
    "fullDescription": "Ask Cursor to locate the code responsible for a behavior, propose a small change and run the relevant checks. Review the diff before committing.",
    "bestFor": [
      "Codebase-wide refactoring",
      "Multi-file edits",
      "Understanding unfamiliar codebases",
      "AI-assisted debugging"
    ],
    "steps": [
      "Download Cursor at cursor.sh, it imports your VS Code settings automatically.",
      "Press Cmd+K to edit inline, or Cmd+L to open the chat panel.",
      "Use @ to reference specific files, folders, or docs in your prompt."
    ],
    "url": "https://cursor.com",
    "tips": [
      "Cursor is a fork of VS Code — your extensions, keybindings, and themes import on first launch, so there's no learning curve.",
      "Use Cmd+K for inline edits (\"refactor this function\") and Cmd+L for the chat panel that can see your whole codebase.",
      "Add a .cursorrules file to your repo to give the AI persistent context about your stack and conventions — it dramatically improves suggestions.",
      "Agent mode can make multi-file changes; review every diff before accepting — it's powerful but occasionally confidently wrong."
    ],
    "faqs": [
      {
        "q": "Cursor vs GitHub Copilot — which is better?",
        "a": "Copilot is a great autocomplete inside your existing editor. Cursor is a full AI-first editor with codebase-wide chat and multi-file agent edits. For AI-heavy workflows Cursor does more; for lightweight autocomplete Copilot is lighter."
      },
      {
        "q": "Can Cursor understand my whole project?",
        "a": "Yes — it indexes your codebase so chat and edits can reference files you haven't opened, which is its biggest advantage over plain autocomplete."
      }
    ]
  },
  {
    "name": "Replit AI",
    "domain": "replit.com",
    "icon": "🔧",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Browser-based coding with AI assistance, no setup required.",
    "fullDescription": "Replit AI is a fully browser-based coding environment with built-in AI that can write, debug, and explain code. It's ideal for beginners, quick prototypes, and anyone who doesn't want to deal with local development setup.",
    "bestFor": [
      "Quick prototypes and experiments",
      "Learning to code",
      "Browser-based development",
      "Collaborative coding"
    ],
    "steps": [
      "Go to replit.com and create a new Repl in any language.",
      "Describe what you want to build to the AI assistant in the chat panel.",
      "Run and share your app instantly from the browser with one click."
    ],
    "tips": [
      "Agent works best with a clear spec: describe the app's pages, data, and one core flow in your first message — 'build me an app' prompts produce throwaway scaffolds.",
      "Let Agent run its plan, then review the diff before accepting — treating it as a junior dev whose PRs you review beats blind acceptance.",
      "Use the Assistant chat for explain/debug ('why is this route 500ing?') — it reads your whole Repl's context, which generic ChatGPT can't.",
      "Deploy early via Replit's hosting to catch environment issues while the app is small — everything works in the editor until it doesn't in production.",
      "Pin your dependencies when Agent adds packages — it sometimes grabs latest versions that break; lock what works."
    ],
    "faqs": [
      {
        "q": "Can Replit Agent build a real production app?",
        "a": "It genuinely builds working full-stack apps — CRUD tools, dashboards, bots — deployable on Replit. For complex production systems you'll still restructure its output; think 'fastest prototype ever' rather than 'replaces your team'."
      },
      {
        "q": "Replit AI vs Cursor?",
        "a": "Replit is a browser IDE + hosting + AI in one, ideal for starting from zero and shipping small apps fast. Cursor is a local editor for working on existing codebases with more precise control. Beginners: Replit. Working devs: Cursor."
      }
    ],
    "url": "https://replit.com"
  },
  {
    "name": "Tabnine",
    "domain": "tabnine.com",
    "icon": "🛠️",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Privacy-first AI code completion for all major IDEs.",
    "fullDescription": "Tabnine is an enterprise-ready AI code completion tool with a strong focus on privacy and security. It can run models locally on-device, making it the preferred choice for teams who cannot send code to external servers.",
    "bestFor": [
      "Enterprise and security-conscious teams",
      "Privacy-first development",
      "All major IDEs",
      "Team coding consistency"
    ],
    "steps": [
      "Install the Tabnine plugin in your IDE (VS Code, IntelliJ, etc.).",
      "Tabnine learns your team's codebase style over time automatically.",
      "Get context-aware suggestions as you type and accept with Tab."
    ],
    "url": "https://tabnine.com",
    "tips": [
      "Point Tabnine at your own repos so completions match your codebase conventions, not generic patterns.",
      "It runs locally/privately by design — choose this over cloud assistants when code can't leave your environment.",
      "Accept short completions and keep typing; Tabnine shines at line-level speed more than whole-file generation.",
      "Pair it with your IDE's own linter — Tabnine speeds writing, it doesn't replace review."
    ],
    "faqs": [
      {
        "q": "How is Tabnine different from Copilot?",
        "a": "Tabnine emphasizes privacy and on-prem/local deployment, and can be trained on your own code — a common pick for teams with strict data rules."
      },
      {
        "q": "Which languages does it support?",
        "a": "All mainstream languages — JavaScript/TypeScript, Python, Java, Go, C/C++, and more — inside popular IDEs like VS Code and JetBrains."
      }
    ]
  },
  {
    "name": "Kiro",
    "domain": "kiro.dev",
    "icon": "☁️",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Turn a feature request into requirements, a design and a list of implementation tasks.",
    "fullDescription": "Start with a small change on a branch. Review file edits and terminal commands before approving them.",
    "bestFor": [
      "Feature specs",
      "Planning changes",
      "Writing tests"
    ],
    "steps": [
      "Open a project you control in Kiro.",
      "Describe one feature and the behavior that must stay unchanged.",
      "Review the proposed tasks, implement one and run its acceptance test."
    ],
    "url": "https://kiro.dev"
  },
  {
    "name": "Pieces for Developers",
    "domain": "pieces.app",
    "icon": "🧩",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "AI-powered developer workflow tool.",
    "fullDescription": "Pieces for Developers is an AI-powered workflow tool that saves, organizes, and enriches your code snippets with AI context. It learns from your development patterns and can surface the right snippet at the right time across all your tools.",
    "bestFor": [
      "Code snippet management",
      "Developer workflow automation",
      "Cross-IDE context sharing",
      "Team knowledge sharing"
    ],
    "steps": [
      "Download Pieces at pieces.app and install the desktop app.",
      "Install the IDE plugin for VS Code or JetBrains.",
      "Save snippets with one click and let AI tag and describe them automatically."
    ],
    "url": "https://pieces.app",
    "tips": [
      "Save code snippets as you copy them across the web — Pieces auto-captures context (source, language) so you can find them later by describing what they do.",
      "Use its on-device AI to keep sensitive snippets local rather than sent to a cloud model.",
      "Search your saved snippets in plain English ('the auth middleware I saved last week') instead of scrolling folders.",
      "Pair it with your IDE and browser extensions so capture happens without breaking your flow."
    ],
    "faqs": [
      {
        "q": "What is Pieces best for?",
        "a": "Capturing, organizing, and recalling code snippets and developer context across your IDE, browser, and other tools."
      },
      {
        "q": "Does Pieces send my code to the cloud?",
        "a": "Much of its processing runs on-device by design, aimed at developers who want snippet management without sending code externally."
      }
    ]
  },
  {
    "name": "Runway",
    "domain": "runwayml.com",
    "icon": "🎬",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Professional AI video generation and editing for creators.",
    "fullDescription": "Runway is the leading professional AI video platform, offering text-to-video, image-to-video, video-to-video transformation, green screen removal, and a full suite of AI editing tools. Gen-3 Alpha produces cinematic-quality clips.",
    "bestFor": [
      "AI-generated video clips",
      "Visual effects and compositing",
      "Creative video editing",
      "Professional content production"
    ],
    "steps": [
      "Create an account at runwayml.com and open Gen-3 Alpha.",
      "Write a text prompt describing your scene, camera movement, and style.",
      "Generate, download, and chain clips in Runway's timeline editor."
    ],
    "url": "https://runwayml.com",
    "tips": [
      "Start from a strong still image (generate it in Midjourney or upload a photo) — image-to-video gives far more control than text-to-video.",
      "Keep motion prompts simple: one camera move plus one subject action per clip works much better than complex choreography.",
      "Generate several takes of every shot — AI video is still a numbers game, and picking the best of five beats perfecting one prompt."
    ],
    "faqs": [
      {
        "q": "How long can Runway clips be?",
        "a": "Individual generations are short — seconds, not minutes — and can be extended in increments. Longer videos are made by cutting generated clips together in an editor."
      }
    ]
  },
  {
    "name": "HeyGen",
    "domain": "heygen.com",
    "icon": "🎥",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Create AI avatar videos with realistic human presenters.",
    "fullDescription": "HeyGen lets you create professional avatar videos at scale, either using stock AI avatars or cloning your own voice and likeness with 2 minutes of footage. It supports 40+ languages and produces polished videos in minutes.",
    "bestFor": [
      "Personalized sales and marketing videos",
      "HR onboarding content",
      "Multilingual video localization",
      "Social media presenter videos"
    ],
    "steps": [
      "Sign in at heygen.com.",
      "Pick a stock avatar or record 2 minutes to clone yourself.",
      "Type your script and hit Generate, video ready in minutes with auto-captions."
    ],
    "url": "https://heygen.com",
    "tips": [
      "HeyGen's video translation keeps your voice and lip-syncs it to the new language — record once, publish in a dozen markets.",
      "For a personal avatar, record in even lighting against a plain background; input quality determines output realism.",
      "Keep individual clips short and re-generate problem sentences rather than the whole video to save credits.",
      "Best for talking-head marketing, avatars, and dubbing; not built for cinematic b-roll."
    ],
    "faqs": [
      {
        "q": "What does HeyGen do?",
        "a": "Creates AI avatar videos and dubs existing videos into other languages with realistic lip-sync — popular for marketing, sales outreach, and localizing content."
      }
    ]
  },
  {
    "name": "Synthesia",
    "domain": "synthesia.io",
    "icon": "📹",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "AI presenter videos with avatars reading your script.",
    "fullDescription": "Synthesia is the enterprise standard for AI presenter videos, used by companies like Google, Nike, and Reuters. It creates polished training, product, and explainer videos with realistic AI avatars in 120+ languages.",
    "bestFor": [
      "Corporate training videos",
      "Product demo videos",
      "Multilingual content at scale",
      "Internal communications"
    ],
    "steps": [
      "Sign up at synthesia.io and choose an AI avatar from 140+ options.",
      "Paste your script, the avatar lip-syncs it perfectly.",
      "Select a background, add slides, and click Generate."
    ],
    "url": "https://synthesia.io",
    "tips": [
      "Write for the ear, not the eye — short sentences and clear pauses make AI avatars sound far more natural.",
      "Use the built-in pause and pronunciation controls to fix awkward emphasis before re-rendering; it saves render credits.",
      "Pick an avatar and voice that match your audience's region — accent mismatch is the fastest way to feel 'off'.",
      "Great for training videos and localization (one script, many languages); less suited to emotional or storytelling content."
    ],
    "faqs": [
      {
        "q": "What is Synthesia used for?",
        "a": "Turning scripts into videos of a realistic AI presenter — mainly corporate training, product explainers, and localized versions of the same video in many languages without reshooting."
      },
      {
        "q": "Can I make a custom avatar of myself?",
        "a": "Yes — higher tiers support a personal avatar created from footage you record, though it costs more and requires approval to prevent misuse."
      }
    ]
  },
  {
    "name": "CapCut AI",
    "domain": "capcut.com",
    "icon": "✂️",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Edit video, add captions and reframe clips for social feeds.",
    "fullDescription": "CapCut combines timeline editing with automatic captions and effects. Export a short test first to check quality, watermark settings and any paid assets.",
    "bestFor": [
      "TikTok, Reels, and YouTube Shorts",
      "Auto-caption generation",
      "Quick social video edits",
      "Beginners to video editing"
    ],
    "steps": [
      "Open CapCut and choose the aspect ratio for your destination.",
      "Import a short clip and generate captions. Check names and numbers against the audio.",
      "Preview at phone size and make sure captions stay clear of playback controls."
    ],
    "tips": [
      "Auto Captions is the fastest in the business — generate, then bulk-edit style once and it applies to every caption; always proofread names and jargon.",
      "Use Script to Video for faceless content: paste a script, let it assemble stock + captions + voiceover, then swap the weakest clips manually.",
      "Remove background noise AND enhance voice in one pass under Audio — it rescues phone-recorded audio surprisingly well.",
      "Auto Cut detects silences and cuts them — set it conservative (longer threshold) or it chops breathing room out of your pacing.",
      "Export presets matter: TikTok/Reels/Shorts each get correct resolution, bitrate, and safe margins from the preset menu — don't export generic 1080p."
    ],
    "faqs": [
      {
        "q": "Is CapCut good enough for YouTube, not just TikTok?",
        "a": "Yes for talking-head, vlog, and social-first content — creators publish full YouTube videos from it daily. Complex multi-track color-graded productions still favor Premiere or DaVinci."
      },
      {
        "q": "Does CapCut watermark videos?",
        "a": "Standard exports are watermark-free. Some templates and Pro features add watermarks unless you subscribe — avoid template-based edits if you're staying free."
      }
    ],
    "url": "https://capcut.com"
  },
  {
    "name": "Descript",
    "domain": "descript.com",
    "icon": "🎞️",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Edit video by editing its transcript, the easiest video editor.",
    "fullDescription": "Descript lets you edit audio and video by editing the auto-generated transcript like a document, delete words to cut clips, rearrange sentences to reorder scenes. It also features Overdub for fixing audio mistakes by typing.",
    "bestFor": [
      "YouTube video editing",
      "Podcast production",
      "Removing filler words automatically",
      "Repurposing long-form content"
    ],
    "steps": [
      "Download Descript at descript.com and import your video or audio.",
      "Edit the auto-generated transcript to cut and rearrange clips.",
      "Use Overdub to fix audio mistakes by typing replacement words."
    ],
    "url": "https://descript.com",
    "tips": [
      "Edit the transcript, not the timeline — deleting a sentence of text deletes that audio/video, which is the core magic of Descript.",
      "Use Studio Sound on every voice recording; it removes room echo and background noise almost unbelievably well.",
      "Remove filler words (\"um\", \"uh\") with one click, but review the result — over-aggressive removal sounds unnatural.",
      "Overdub (voice cloning) lets you fix a misspoken word by typing the correction instead of re-recording."
    ],
    "faqs": [
      {
        "q": "Is Descript good for podcasts and YouTube?",
        "a": "It's arguably the fastest editor for talking-content — podcasts, interviews, tutorials, and social clips — because you edit text instead of waveforms. For effects-heavy cinematic video, a traditional NLE is still better."
      }
    ]
  },
  {
    "name": "Invideo AI",
    "domain": "invideo.ai",
    "icon": "▶️",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Turn a text prompt into a full YouTube-ready video.",
    "fullDescription": "Invideo AI turns a text prompt into a complete YouTube-ready video with AI-generated script, stock footage, voiceover, and captions, all in under 10 minutes. It's the fastest way to produce explainer and news-style videos.",
    "bestFor": [
      "YouTube explainer videos",
      "News-style content",
      "Faceless video channels",
      "Content repurposing"
    ],
    "steps": [
      "Go to invideo.ai and describe your video topic.",
      "AI generates the script, selects stock clips, and adds voiceover automatically.",
      "Edit any scene in the browser and export in HD."
    ],
    "tips": [
      "Write your prompt like a creative brief: audience, platform, length, tone ('60-second YouTube Short for beginner investors, energetic') — vague prompts get generic stock montages.",
      "Use 'change the script' commands after generation instead of regenerating from scratch — iterating preserves the parts that worked.",
      "Swap the AI voiceover for your own recording before publishing; it's the single biggest quality upgrade viewers notice.",
      "Give it your brand colors and logo in settings once — every generated video then starts on-brand instead of needing manual fixes.",
      "Generate 2-3 versions of the same brief and harvest the best hook from each — hooks are where AI video tools are least reliable."
    ],
    "faqs": [
      {
        "q": "How does Invideo AI differ from CapCut?",
        "a": "Invideo generates complete videos from a text prompt (script, stock footage, voiceover, captions); CapCut is an editor for footage you already have. Faceless channel operators use Invideo to draft, CapCut to polish."
      },
      {
        "q": "Can I make money with Invideo AI videos on YouTube?",
        "a": "Yes, channels monetize AI-assembled videos — but YouTube demands 'significant original commentary or value' for monetization. Add your own script voice, analysis, or editing; pure unedited AI output risks demonetization."
      }
    ],
    "url": "https://invideo.ai"
  },
  {
    "name": "D-ID",
    "domain": "d-id.com",
    "icon": "👤",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Create talking avatar videos from a photo.",
    "fullDescription": "D-ID turns any photo into a talking avatar video, upload a portrait and type a script, and the AI animates the face realistically with synchronized lip movement and natural expression. Great for personalized video messages.",
    "bestFor": [
      "Talking photo avatars",
      "Personalized video messages",
      "Historical character animations",
      "Educational content"
    ],
    "steps": [
      "Go to d-id.com and create an account.",
      "Upload a portrait photo and paste your script.",
      "Generate the talking video and download or share via link."
    ],
    "url": "https://d-id.com",
    "tips": [
      "Use a high-resolution, front-facing portrait with a neutral expression as the source — side angles and busy lighting break lip-sync.",
      "Write scripts in short sentences; the avatar's delivery sounds more natural with pauses than with long run-ons.",
      "Match the voice to the face — D-ID's voice library plus a fitting portrait sells the illusion far better than a mismatch.",
      "Keep clips short for social; long talking-head AI video is where the uncanny-valley effect creeps in."
    ],
    "faqs": [
      {
        "q": "What is D-ID used for?",
        "a": "Turning a still photo plus a script into a talking-avatar video — common for explainers, training, and personalized outreach."
      },
      {
        "q": "Can I use my own face?",
        "a": "Yes — upload your portrait as the source image; ensure you have rights to any face you use."
      }
    ]
  },
  {
    "name": "Loom AI",
    "domain": "loom.com",
    "icon": "📽️",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Async video messaging with AI summaries.",
    "fullDescription": "Loom AI enhances the popular async video messaging app with AI-generated titles, summaries, chapters, and action items. It automatically transcribes your recordings and identifies key moments so viewers can skim without watching the full video.",
    "bestFor": [
      "Async team communication",
      "Video meeting replacements",
      "Product demos and feedback",
      "Auto-generated video summaries"
    ],
    "steps": [
      "Install Loom at loom.com and record your screen or face.",
      "AI automatically generates a title, summary, and chapters.",
      "Share the link, viewers see the AI summary before deciding to watch."
    ],
    "url": "https://loom.com",
    "tips": [
      "Record in one take and let AI remove filler words and silences — don't re-record for small stumbles.",
      "Use auto-generated titles, summaries, and chapters so viewers can skim before watching.",
      "Turn on the AI summary in shares so non-watchers still get the message."
    ],
    "faqs": [
      {
        "q": "What is Loom AI?",
        "a": "AI features inside Loom's screen recorder: filler-word removal, auto titles, summaries, chapters, and message drafts from your recordings."
      },
      {
        "q": "What is Loom best for?",
        "a": "Async updates, walkthroughs, and bug reports — anywhere a 3-minute video replaces a meeting or a wall of text."
      }
    ]
  },
  {
    "name": "Captions",
    "domain": "captions.ai",
    "icon": "💬",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "AI video editor with auto-captions and effects.",
    "fullDescription": "Captions is an AI video editor focused on content creators, it adds accurate auto-captions, removes filler words, generates B-roll, adds AI eye contact correction, and creates short clips from long videos automatically.",
    "bestFor": [
      "Creator auto-captions",
      "Filler word removal",
      "Eye contact correction",
      "Short-form content creation"
    ],
    "steps": [
      "Download the Captions app or go to captions.ai.",
      "Upload your video and let AI generate captions and identify filler words.",
      "Apply AI effects, export, and post directly to social platforms."
    ],
    "url": "https://captions.ai",
    "tips": [
      "Record with clear audio — Captions' auto-captioning and editing lean on a clean transcript, so bad audio compounds downstream.",
      "Use the AI Eye Contact feature sparingly; it's impressive but looks off if you're reading a script far from the lens.",
      "Pick one caption style and reuse it for brand consistency across every clip.",
      "Trim filler words with the transcript editor — deleting text deletes the video, which is far faster than scrubbing the timeline."
    ],
    "faqs": [
      {
        "q": "What is Captions app?",
        "a": "An AI-powered video creation and editing app focused on talking-head content — auto-captions, transcript editing, dubbing, and effects."
      },
      {
        "q": "What is it best for?",
        "a": "Short-form creators making talking-head videos for TikTok, Reels, and Shorts who want fast captions and cleanup on mobile."
      }
    ]
  },
  {
    "name": "Suno",
    "domain": "suno.com",
    "icon": "🎵",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "Create full songs with lyrics and music from a text prompt.",
    "fullDescription": "Suno is the leading AI music generator, producing complete radio-quality songs, vocals, instruments, lyrics, from a simple text prompt. It supports any genre and has become the go-to tool for anyone who wants original music without musical training.",
    "bestFor": [
      "Original songs with vocals",
      "Jingles and branded music",
      "Background music for videos",
      "Any genre on demand"
    ],
    "steps": [
      "Go to suno.com and sign in with Google, free plan included.",
      "Click Create and describe your song genre, mood, and theme.",
      "Generate two variations, pick your favorite, and download."
    ],
    "url": "https://suno.com",
    "tips": [
      "Put style, mood, and instruments in the style box and actual lyrics in the lyrics box — mixing them confuses the model.",
      "Use [Verse], [Chorus], [Bridge] tags in your lyrics to control song structure.",
      "Generate several takes of the same prompt — quality varies run to run, so pick the best rather than settling for the first.",
      "For a clean instrumental, leave lyrics empty and describe the vibe; great for background music and intros."
    ],
    "faqs": [
      {
        "q": "What is Suno best for?",
        "a": "Fast, complete songs from a text prompt — jingles, background tracks, demos, and fun personalized songs. Full vocals and instrumentation, no music skills needed."
      }
    ]
  },
  {
    "name": "Udio",
    "domain": "udio.com",
    "icon": "🎶",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "Generate original music tracks in any genre from text.",
    "fullDescription": "Udio produces high-fidelity AI music with exceptional sonic quality and fine-grained style controls. Its track extension feature lets you seamlessly lengthen tracks, and it excels at complex compositions in challenging genres.",
    "bestFor": [
      "High-fidelity instrumental music",
      "Genre-specific compositions",
      "Extended music tracks",
      "Experimental music styles"
    ],
    "steps": [
      "Visit udio.com and sign in.",
      "Enter a prompt with genre, instruments, and mood.",
      "Use Extend to make tracks longer or remix specific sections."
    ],
    "url": "https://udio.com",
    "tips": [
      "Write prompts like a music journalist — genre, era, mood, instrumentation ('90s trip-hop, melancholic, female vocal, vinyl crackle') — not like a tech spec.",
      "Use custom lyrics mode with [Verse]/[Chorus] structure tags for songs that need to say something specific."
    ],
    "faqs": [
      {
        "q": "Udio vs Suno?",
        "a": "Both make complete songs with vocals. Suno is often better at catchy pop structure and ease; Udio frequently wins on audio fidelity and genre authenticity. Taste-test both with the same prompt — preferences split roughly 50/50."
      }
    ]
  },
  {
    "name": "Mubert",
    "domain": "mubert.com",
    "icon": "🎼",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "Royalty-free AI background music for videos and podcasts.",
    "fullDescription": "Mubert generates adaptive, royalty-free background music for any use case, YouTube videos, podcasts, apps, and live streams. It creates music to a precise duration and lets you set mood, BPM, and genre.",
    "bestFor": [
      "Royalty-free background music",
      "YouTube and podcast soundtracks",
      "Precise duration music generation",
      "App and game soundscapes"
    ],
    "steps": [
      "Go to mubert.com/generate and select your use case.",
      "Set mood, genre, BPM, and exact duration.",
      "Generate, preview, and download with a royalty-free license."
    ],
    "url": "https://mubert.com",
    "tips": [
      "Pick a mood/genre tag rather than free text — Mubert's tag-based generation is more reliable than open prompts.",
      "Use the API/for-creators tier if you need royalty-cleared music inside an app or video product.",
      "Generate longer loops than you need and trim in your editor; seams are cleaner than requesting exact lengths.",
      "Save favorites — Mubert's catalog updates, and a track you liked may shift or rotate out."
    ],
    "faqs": [
      {
        "q": "What is Mubert best for?",
        "a": "Royalty-free background and ambient music for videos, streams, and apps, generated instantly by mood or genre."
      }
    ]
  },
  {
    "name": "Soundraw",
    "domain": "soundraw.io",
    "icon": "🎸",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "AI music generator for content creators.",
    "fullDescription": "Soundraw lets you generate and fully customize AI music, adjust tempo, instruments, and structure section by section. Unlike most AI music tools, you can edit the generated music in detail before downloading.",
    "bestFor": [
      "Customizable background music",
      "YouTube and content creator soundtracks",
      "Mood-specific music generation",
      "Royalty-free music libraries"
    ],
    "steps": [
      "Go to soundraw.io and choose a mood, genre, and length.",
      "AI generates multiple tracks, pick the closest match.",
      "Customize instruments, tempo, and structure section by section, then download."
    ],
    "url": "https://soundraw.io",
    "tips": [
      "Filter by mood, genre, and length first, then fine-tune energy curves per section (intro/build/drop) for the exact arc you need.",
      "Regenerate the same structure with a different 'theme' to keep song length and section timing while changing the vibe.",
      "Export stems if your plan includes them, for finer mixing control in your own DAW."
    ],
    "faqs": [
      {
        "q": "Is Soundraw good for YouTube?",
        "a": "Yes — it's specifically built for royalty-free use in videos, with plans covering monetized YouTube content."
      },
      {
        "q": "What is Soundraw best for?",
        "a": "Creators who want customizable, royalty-free background music with control over structure and mood, not just a random loop."
      }
    ]
  },
  {
    "name": "Boomy",
    "domain": "boomy.com",
    "icon": "🎤",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "Create and release AI-generated songs.",
    "fullDescription": "Boomy is unique in that it lets you create AI-generated songs and release them to Spotify, Apple Music, and other streaming platforms to earn royalties. It's the simplest path from AI music creation to commercial release.",
    "bestFor": [
      "Creating and releasing music",
      "Passive income from AI songs",
      "Beginner music producers",
      "Quick song generation"
    ],
    "steps": [
      "Go to boomy.com and click Create Song.",
      "Choose a music style and let AI generate a complete track.",
      "Customize, claim ownership, and submit to streaming platforms."
    ],
    "url": "https://boomy.com",
    "tips": [
      "Start from a genre template, then use the mixing tools to adjust before saving — raw generations are a starting point.",
      "Use Boomy's distribution feature to release finished tracks to Spotify and other platforms directly from the app.",
      "Layer multiple generated sections (intro, verse, drop) into one track rather than accepting a single generation as final."
    ],
    "faqs": [
      {
        "q": "Can I release Boomy songs on Spotify?",
        "a": "Yes — Boomy has built-in distribution to major streaming platforms on its paid release plans."
      },
      {
        "q": "What is Boomy best for?",
        "a": "Quickly generating and releasing original songs without any music production background."
      }
    ]
  },
  {
    "name": "Loudly",
    "domain": "loudly.com",
    "icon": "🔊",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "AI music generation with style controls.",
    "fullDescription": "Loudly combines AI music generation with a library of 170,000+ royalty-free tracks. Its smart filters let you dial in mood, energy level, instruments, and genre to find or generate exactly the track you need.",
    "bestFor": [
      "Royalty-free music library access",
      "Mood and energy-based search",
      "Content creator soundtracks",
      "Podcast and video music"
    ],
    "steps": [
      "Go to loudly.com and sign in.",
      "Choose mood, energy, genre, and instruments to describe your track.",
      "Generate AI music or search the library, then download royalty-free."
    ],
    "url": "https://loudly.com",
    "tips": [
      "Use genre and mood sliders together — combining both narrows results faster than either alone.",
      "Loudly's Soundtrack tool is built for creators needing music matched to video length; input your exact runtime.",
      "Try the Studio for finer edits (stems, tempo) once you've found a generation you like.",
      "Confirm license type per use case — social content, ads, and apps may need different tiers."
    ],
    "faqs": [
      {
        "q": "What is Loudly best for?",
        "a": "Generating royalty-free music matched to a specific video length, plus a mobile-friendly workflow for creators."
      },
      {
        "q": "Does Loudly offer stems?",
        "a": "Yes, on higher tiers — useful for remixing or adjusting the balance of a generated track."
      }
    ]
  },
  {
    "name": "Elicit",
    "domain": "elicit.com",
    "icon": "📚",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "AI research assistant trained on academic papers.",
    "fullDescription": "Elicit is an AI research assistant specifically trained on academic literature. It finds relevant papers, extracts key findings, and lets you compare results across studies, an essential tool for systematic reviews and academic research.",
    "bestFor": [
      "Academic literature reviews",
      "Systematic reviews",
      "Evidence synthesis",
      "Finding key papers on a topic"
    ],
    "steps": [
      "Visit elicit.com and sign in.",
      "Type your research question, Elicit surfaces the most relevant papers.",
      "Use extraction columns to pull key findings side-by-side across studies."
    ],
    "url": "https://elicit.com",
    "tips": [
      "Ask a specific research question, not a keyword — Elicit works like a research assistant and rewards full questions.",
      "Use the table view to extract the same field (sample size, method, outcome) across many papers at once.",
      "Always open the source paper before citing — Elicit surfaces and summarizes, but you're responsible for accuracy.",
      "Star and organize papers into a workspace so a literature review builds up over sessions."
    ],
    "faqs": [
      {
        "q": "What is Elicit for?",
        "a": "A research assistant that finds, summarizes, and extracts data from academic papers — built for literature reviews and evidence gathering."
      },
      {
        "q": "Is Elicit accurate?",
        "a": "It surfaces real papers and structured summaries, but it can miss nuance — verify claims against the original source before relying on them."
      }
    ]
  },
  {
    "name": "Consensus",
    "domain": "consensus.app",
    "icon": "🔬",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "AI search engine for scientific and medical evidence.",
    "fullDescription": "Consensus is an AI search engine that extracts findings directly from peer-reviewed papers, giving you evidence-backed answers to scientific questions. It's especially valuable for medical, nutrition, and health research.",
    "bestFor": [
      "Medical and health research",
      "Scientific evidence verification",
      "Nutrition and lifestyle research",
      "Academic citations"
    ],
    "steps": [
      "Go to consensus.app and ask your research question.",
      "Get answers extracted directly from peer-reviewed papers with citations.",
      "Filter by study type and export references."
    ],
    "url": "https://consensus.app",
    "tips": [
      "Phrase queries as yes/no research questions — 'Does X improve Y?' — to get the clearest evidence synthesis.",
      "Check the Consensus Meter for how strongly the literature agrees, but read a few underlying papers before concluding.",
      "Use it to find seminal papers fast, then switch to the full text for methodology detail.",
      "Filter by study type and recency to avoid leaning on a single outdated result."
    ],
    "faqs": [
      {
        "q": "What is Consensus?",
        "a": "An AI search engine that answers questions using findings from peer-reviewed research papers, with a meter showing scientific agreement."
      },
      {
        "q": "Is it a replacement for Google Scholar?",
        "a": "No — it's complementary. Consensus synthesizes findings for quick answers; Scholar is better for exhaustive citation tracking."
      }
    ]
  },
  {
    "name": "Otter.ai",
    "domain": "otter.ai",
    "icon": "🎙️",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "AI meeting recorder and transcriber with instant summaries.",
    "fullDescription": "Otter.ai automatically transcribes meetings, interviews, and lectures in real time, generating searchable transcripts and AI summaries. It integrates with Zoom, Google Meet, and Microsoft Teams.",
    "bestFor": [
      "Meeting transcription",
      "Interview notes",
      "Lecture capture",
      "Async meeting summaries"
    ],
    "steps": [
      "Go to otter.ai and connect your Google or Zoom calendar.",
      "Join any meeting, Otter auto-joins and transcribes live.",
      "Search highlights and share the AI summary after the call."
    ],
    "url": "https://otter.ai",
    "tips": [
      "Connect your calendar so Otter auto-joins Zoom/Meet/Teams calls and transcribes without you pressing record.",
      "Review the auto-generated summary and action items right after the meeting while context is fresh — that's where most of the value is.",
      "Train custom vocabulary with names and jargon to cut recurring transcription errors.",
      "Export or sync transcripts to your notes app; the searchable archive is more useful than any single transcript."
    ],
    "faqs": [
      {
        "q": "How accurate is Otter.ai?",
        "a": "Strong for clear English meetings, weaker with heavy accents, crosstalk, or poor mic audio. Always skim for names and technical terms."
      },
      {
        "q": "Otter vs the transcription built into Zoom/Teams?",
        "a": "Otter works across platforms with one searchable archive, better summaries, and action-item extraction. If you live in one platform, native transcription may be enough."
      }
    ]
  },
  {
    "name": "Semantic Scholar",
    "domain": "semanticscholar.org",
    "icon": "🎓",
    "pricing": "Free",
    "category": "Research",
    "shortDescription": "Free AI-powered academic search engine.",
    "fullDescription": "Semantic Scholar is a free AI-powered academic search engine from the Allen Institute for AI, indexing 220 million papers. Its AI Summarizer generates paper highlights, and it maps citation relationships to help researchers find the most influential work.",
    "bestFor": [
      "Free academic paper search",
      "Citation network exploration",
      "Discovering influential papers",
      "AI-summarized paper highlights"
    ],
    "steps": [
      "Search Semantic Scholar for a paper by title or author.",
      "Search your topic and use filters for year, field, and study type.",
      "Click a paper to see AI-generated highlights and its citation network."
    ],
    "url": "https://semanticscholar.org",
    "tips": [
      "Use the TL;DR summaries to triage dozens of papers fast before reading any in full.",
      "Follow the 'highly influential citations' filter to find papers that actually shaped a field, not just any citation.",
      "Set up alerts for an author or topic so new relevant papers surface automatically.",
      "Use the API if you're building a research tool — it's free and well-documented."
    ],
    "faqs": [
      {
        "q": "What is Semantic Scholar best for?",
        "a": "Fast literature discovery with AI-generated summaries and influence-based citation ranking, mostly for STEM fields."
      },
      {
        "q": "How is it different from Google Scholar?",
        "a": "It adds AI summaries, influential-citation filtering, and a cleaner API — Google Scholar has broader coverage across more fields."
      }
    ]
  },
  {
    "name": "Scite",
    "domain": "scite.ai",
    "icon": "📋",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "AI tool that shows how papers have been cited.",
    "fullDescription": "Scite analyzes citation context, showing whether papers are cited supportively, contrastingly, or just mentioned. This helps researchers quickly assess the credibility and controversy around any scientific claim.",
    "bestFor": [
      "Citation context analysis",
      "Credibility assessment of papers",
      "Identifying contested research",
      "Systematic evidence review"
    ],
    "steps": [
      "Go to scite.ai and search for a paper or claim.",
      "See whether citing papers support, contrast, or just mention the original.",
      "Filter by citation type to find the most relevant supporting or contradicting evidence."
    ],
    "url": "https://scite.ai",
    "tips": [
      "Check 'Smart Citations' to see whether a paper's later citations support or contradict its findings, not just cite it.",
      "Use it to vet a claim before relying on it — a highly-cited paper with many contradicting citations is a red flag.",
      "Combine with a reference manager; Scite has browser and Zotero integrations to check papers as you collect them.",
      "Use the dashboard view for a quick supporting-vs-contrasting ratio before deep-diving a paper."
    ],
    "faqs": [
      {
        "q": "What is Scite best for?",
        "a": "Verifying whether a paper's claims have held up — seeing if later research supports, contradicts, or just mentions it."
      },
      {
        "q": "Who uses Scite?",
        "a": "Researchers, students, and fact-checkers who need to gauge the reliability of a paper beyond raw citation count."
      }
    ]
  },
  {
    "name": "Research Rabbit",
    "domain": "researchrabbitapp.com",
    "icon": "🐇",
    "pricing": "Free",
    "category": "Research",
    "shortDescription": "AI paper discovery and visualization.",
    "fullDescription": "Research Rabbit is a free AI-powered literature discovery tool that maps citation networks visually, helping researchers find related papers they didn't know existed. It's often described as 'Spotify for research papers.'",
    "bestFor": [
      "Literature discovery",
      "Citation network visualization",
      "Finding related papers",
      "Building reading lists"
    ],
    "steps": [
      "Go to researchrabbitapp.com and sign in.",
      "Add a paper you know is relevant to start building your collection.",
      "Let AI surface related papers and visualize the citation network."
    ],
    "url": "https://researchrabbitapp.com",
    "tips": [
      "Add a few seed papers you already trust, then explore the visual network of related work it builds around them.",
      "Use the 'Similar Work' and 'Earlier/Later Work' views to trace how a research area evolved over time.",
      "Set collections to auto-update when new relevant papers publish, functioning like a personalized research feed.",
      "It's free — pair with Scite or Semantic Scholar for verifying claims once you've mapped the landscape."
    ],
    "faqs": [
      {
        "q": "What is Research Rabbit best for?",
        "a": "Visually mapping a research field from a few seed papers, discovering related and foundational work you'd otherwise miss."
      },
      {
        "q": "Does it replace Google Scholar?",
        "a": "No — it complements it; Research Rabbit is for discovery and mapping, not full-text search or citation counts."
      }
    ]
  },
  {
    "name": "Explainpaper",
    "domain": "explainpaper.com",
    "icon": "📄",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "Upload a paper and AI explains the hard parts.",
    "fullDescription": "Explainpaper lets you upload any academic paper and highlight confusing text to get plain-English AI explanations. It makes dense technical literature accessible to students and practitioners without deep domain expertise.",
    "bestFor": [
      "Understanding technical papers",
      "Students reading outside their field",
      "Quick paper comprehension",
      "Making research accessible"
    ],
    "steps": [
      "Go to explainpaper.com and upload a PDF paper.",
      "Highlight any confusing text and click Explain.",
      "Ask follow-up questions to go deeper on any concept."
    ],
    "url": "https://explainpaper.com",
    "tips": [
      "Upload the PDF and highlight the exact confusing sentence or term — targeted highlights get far better explanations than asking generally.",
      "Ask follow-up questions in the chat next to the highlight; it keeps the paper's context loaded.",
      "Use it for dense math or jargon-heavy sections first; it adds the most value where papers are least readable.",
      "Cross-check key explanations against the actual paper — it's a reading aid, not a substitute for the source."
    ],
    "faqs": [
      {
        "q": "What is Explainpaper best for?",
        "a": "Making dense academic papers readable by explaining highlighted passages in plain language."
      },
      {
        "q": "Does Explainpaper replace reading the paper?",
        "a": "No — it's a comprehension aid for hard passages, not a summarizer or replacement for the full text."
      }
    ]
  },
  {
    "name": "Notion AI",
    "domain": "notion.so",
    "icon": "🗂️",
    "pricing": "Paid",
    "category": "Writing",
    "shortDescription": "Search workspace pages, summarize notes and draft text inside Notion.",
    "fullDescription": "Use meeting notes to create a decision log. Check that each action has an owner, a due date and a link to the relevant page.",
    "bestFor": [
      "Summarizing meeting notes",
      "Drafting documents in Notion",
      "Action item extraction",
      "Database auto-fill"
    ],
    "steps": [
      "Open a meeting page you have permission to share.",
      "Ask for a list of decisions, owners and due dates, with missing values flagged.",
      "Verify each task against the notes before assigning it."
    ],
    "url": "https://notion.so/product/ai",
    "tips": [
      "Its superpower is working over your existing pages — ask it to summarize meeting notes or draft from a doc you already have in Notion.",
      "Use it for first drafts and structure (agendas, briefs, project plans) directly where the work already lives, skipping copy-paste.",
      "Q&A can answer questions across your whole workspace — treat it as search that reads everything for you."
    ],
    "faqs": [
      {
        "q": "Is Notion AI as good as ChatGPT?",
        "a": "For general questions, no. Its advantage is context: it reads your workspace, so for summarizing, drafting, and answering questions about your own docs and projects, it's more convenient than any external chatbot."
      },
      {
        "q": "Can Notion AI see my private pages?",
        "a": "It works within your workspace's existing permissions — it only uses content you (and it) have access to, and Notion states customer data isn't used to train models by default."
      }
    ]
  },
  {
    "name": "Reclaim.ai",
    "domain": "reclaim.ai",
    "icon": "📅",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "AI calendar optimizer that auto-schedules your tasks.",
    "fullDescription": "Reclaim.ai integrates with your Google Calendar and automatically schedules your tasks, habits, and buffer time around existing meetings. It dynamically reschedules when priorities shift.",
    "bestFor": [
      "Automatic task scheduling",
      "Focus time blocking",
      "Calendar optimization",
      "Habit scheduling"
    ],
    "steps": [
      "Connect your Google Calendar at reclaim.ai.",
      "Add your tasks and habits with time estimates and priorities.",
      "Reclaim auto-schedules them around your existing meetings and reschedules as needed."
    ],
    "url": "https://reclaim.ai",
    "tips": [
      "Connect your calendar and define your priorities — Reclaim auto-schedules tasks and habits into free slots.",
      "Set 'habits' for recurring focus time so deep work gets protected before meetings fill your day.",
      "Use Smart Meetings to find times that fit everyone without endless back-and-forth.",
      "Let it defend focus blocks — Reclaim reshuffles flexible tasks when meetings get booked."
    ],
    "faqs": [
      {
        "q": "What is Reclaim.ai?",
        "a": "An AI scheduling assistant that automatically blocks time for tasks, habits, and meetings on your calendar based on your priorities."
      },
      {
        "q": "Who is Reclaim.ai best for?",
        "a": "Busy professionals and teams who want their calendar to auto-manage focus time, tasks, and meetings instead of scheduling everything manually."
      }
    ]
  },
  {
    "name": "Motion",
    "domain": "usemotion.com",
    "icon": "⏱️",
    "pricing": "Paid",
    "category": "Productivity",
    "shortDescription": "AI that builds your perfect daily schedule automatically.",
    "fullDescription": "Motion is an AI-powered task and calendar manager that builds your optimal daily schedule automatically based on deadlines, priorities, and meeting availability. Incomplete tasks are automatically rescheduled without manual intervention.",
    "bestFor": [
      "Automatic daily schedule creation",
      "Deadline tracking",
      "Task prioritization",
      "Time management"
    ],
    "steps": [
      "Sign up at usemotion.com and add your tasks and deadlines.",
      "Connect your calendar, Motion builds your optimal schedule automatically.",
      "Incomplete tasks are rescheduled to the next best available slot."
    ],
    "url": "https://usemotion.com",
    "tips": [
      "Trust the auto-scheduler for a full week before overriding it — the AI needs your real completion patterns to calibrate.",
      "Enter true deadlines and priorities, not aspirational ones — Motion reshuffles your calendar around them, so garbage in means chaos out.",
      "Block 'protected time' for deep work first; Motion schedules tasks around protected blocks rather than through them."
    ],
    "faqs": [
      {
        "q": "What makes Motion different from Todoist or a calendar?",
        "a": "Motion doesn't just store tasks — it automatically schedules them into your calendar based on deadlines, priorities, and available time, and reshuffles everything when meetings land or tasks slip."
      },
      {
        "q": "Motion vs Reclaim?",
        "a": "Both auto-schedule. Reclaim is calendar-first (habits, buffer time, Google Calendar native) and cheaper; Motion is task-first with built-in project management. Teams managing projects lean Motion; individuals defending focus time lean Reclaim."
      }
    ]
  },
  {
    "name": "Mem",
    "domain": "mem.ai",
    "icon": "🧠",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "AI-powered note-taking that organizes itself.",
    "fullDescription": "Mem is an AI note-taking app that automatically organizes your notes using AI, no folders or tags required. Its chat feature lets you ask questions across all your notes, making your knowledge base searchable in natural language.",
    "bestFor": [
      "Automatic note organization",
      "Knowledge base Q&A",
      "Meeting note capture",
      "Personal knowledge management"
    ],
    "steps": [
      "Sign up at mem.ai and start creating notes, no folder structure needed.",
      "Capture notes naturally and Mem's AI tags and connects them automatically.",
      "Use the chat feature to ask questions across your entire knowledge base."
    ],
    "url": "https://mem.ai",
    "tips": [
      "Write notes fast without organizing — Mem's AI auto-connects related notes so you don't need folders.",
      "Use Mem Chat to ask questions across your entire notes history in natural language.",
      "Let auto-tagging run rather than manually tagging everything; review and correct occasionally instead.",
      "Pin a 'daily note' as your capture point, then let related notes surface automatically over time."
    ],
    "faqs": [
      {
        "q": "What is Mem best for?",
        "a": "Note-taking without manual organization — its AI links related notes automatically instead of relying on folders and tags."
      },
      {
        "q": "Is Mem good for teams?",
        "a": "It's built primarily for individual knowledge management; team features are more limited than dedicated wiki tools."
      }
    ]
  },
  {
    "name": "Taskade",
    "domain": "taskade.com",
    "icon": "✅",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "AI project management and team collaboration.",
    "fullDescription": "Taskade is an AI-powered project management and collaboration tool that can generate project plans, write tasks, summarize docs, and run AI agents, all within a real-time collaborative workspace for teams.",
    "bestFor": [
      "AI-generated project plans",
      "Team collaboration",
      "Task automation with AI agents",
      "Flexible views: list, board, mind map"
    ],
    "steps": [
      "Sign up at taskade.com and create a new project.",
      "Use AI to generate a project plan from a simple description.",
      "Collaborate with your team in real time and use AI agents to automate tasks."
    ],
    "url": "https://taskade.com",
    "tips": [
      "Start from a template and let the AI generate the first task breakdown, then prune — it over-produces subtasks.",
      "Use the same project in list, board, and mind-map views depending on the work; switching views costs nothing.",
      "Assign the built-in AI agents to recurring jobs (summarize, research) so they run inside the project, not in a separate chat.",
      "Keep one workspace per client/area — Taskade gets noisy fast if everything lives in one project."
    ],
    "faqs": [
      {
        "q": "What is Taskade?",
        "a": "An AI-powered productivity app combining tasks, notes, mind maps, and chat with built-in AI agents that can plan and execute inside your projects."
      },
      {
        "q": "What is Taskade best for?",
        "a": "Solo users and small teams who want tasks, docs, and AI assistance in one workspace instead of stitching several apps together."
      }
    ]
  },
  {
    "name": "Fireflies.ai",
    "domain": "fireflies.ai",
    "icon": "🔥",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "AI meeting assistant that records and transcribes.",
    "fullDescription": "Fireflies.ai automatically joins your video meetings to record, transcribe, and summarize. It extracts action items, key decisions, and searchable highlights, making every meeting accessible after the fact.",
    "bestFor": [
      "Automatic meeting transcription",
      "Action item extraction",
      "Meeting search and recall",
      "Team meeting archives"
    ],
    "steps": [
      "Sign up at fireflies.ai and connect your calendar and meeting tools.",
      "Fireflies automatically joins meetings and starts recording.",
      "Access transcripts, summaries, and action items in your dashboard after each meeting."
    ],
    "tips": [
      "Invite fred@fireflies.ai to meetings selectively via calendar rules — auto-joining every call burns credits and unnerves external guests.",
      "Use Smart Search operators ('action items by me', 'questions asked') instead of rereading transcripts — retrieval is the product.",
      "Set up channel routing: sales calls → CRM, team syncs → Slack summary. The Zapier/native integrations are where Fireflies pays for itself.",
      "Correct speaker labels in the first few meetings — the model learns voices and accuracy compounds.",
      "Record a 30-second custom vocabulary note (product names, jargon) — transcription accuracy on your niche terms improves noticeably."
    ],
    "faqs": [
      {
        "q": "Fireflies vs Otter?",
        "a": "Otter has the better live-transcript experience and mobile app; Fireflies wins on integrations, search, and multi-platform meeting coverage (Zoom, Meet, Teams, dialers). Ops/sales teams usually land on Fireflies."
      },
      {
        "q": "Is it legal to record meetings with Fireflies?",
        "a": "Recording laws vary — many regions require participant consent. Fireflies announces itself in meetings by default; keep that on, and check your jurisdiction and company policy."
      }
    ],
    "url": "https://fireflies.ai"
  },
  {
    "name": "Superhuman",
    "domain": "superhuman.com",
    "icon": "⚡",
    "pricing": "Paid",
    "category": "Productivity",
    "shortDescription": "AI-powered email client.",
    "fullDescription": "Superhuman is a premium AI-powered email client that dramatically speeds up email processing with keyboard shortcuts, AI triage, instant search, and AI email drafting. It's used by high-performers who process hundreds of emails daily.",
    "bestFor": [
      "High-volume email management",
      "Fast email triage",
      "AI email drafting",
      "Inbox zero workflow"
    ],
    "steps": [
      "Apply at superhuman.com and complete the onboarding call.",
      "Learn the keyboard shortcuts, the entire interface is keyboard-driven.",
      "Use AI to draft replies and let AI triage automatically sort your inbox."
    ],
    "url": "https://superhuman.com",
    "tips": [
      "Learn the keyboard shortcuts early — Superhuman's whole speed advantage comes from never touching the mouse.",
      "Use Split Inbox to separate VIP senders, newsletters, and everything else so important mail surfaces first.",
      "Let the AI draft replies, then edit for tone — it nails structure but read before sending.",
      "Set up Snippets for messages you send often; they expand instantly and save real time."
    ],
    "faqs": [
      {
        "q": "What is Superhuman?",
        "a": "A fast, keyboard-driven email client with AI features for drafting, triage, and inbox management, aimed at professionals who live in their inbox."
      },
      {
        "q": "Is Superhuman worth the price?",
        "a": "It's premium-priced, but heavy email users often find the speed and shortcuts pay back the cost in saved time. Lighter users may not need it."
      },
      {
        "q": "Does Superhuman work with Gmail and Outlook?",
        "a": "Yes — it works on top of Gmail and Outlook accounts, keeping your existing address while replacing the interface."
      }
    ]
  },
  {
    "name": "Surfer SEO",
    "domain": "surferseo.com",
    "icon": "📈",
    "pricing": "Paid",
    "category": "Marketing",
    "shortDescription": "Data-driven SEO tool to rank higher on Google.",
    "fullDescription": "Surfer SEO analyzes the top-ranking pages for your keyword and tells you exactly what content to include, how long it should be, and which NLP terms to use to maximize your chances of ranking on Google.",
    "bestFor": [
      "SEO-optimized blog posts",
      "Content briefs and outlines",
      "SERP analysis",
      "Content editing for rankings"
    ],
    "steps": [
      "Sign up at surferseo.com and create a new Content Editor.",
      "Enter your target keyword, Surfer analyzes the top 10 results.",
      "Write content following the Content Score recommendations to optimize."
    ],
    "tips": [
      "Write in the Content Editor, not your CMS — the live keyword scoring as you type is the entire value; pasting finished drafts in wastes it.",
      "Aim for a Content Score of 70-80. Chasing 95+ leads to keyword stuffing that reads badly and can hurt rankings.",
      "Use the Audit tool on pages ranking positions 5-15 first — that's where Surfer's term-gap fixes produce the fastest movement.",
      "Prune the auto-generated term list: drop irrelevant terms before writing so the score reflects your actual topic, not a keyword soup.",
      "Pair Surfer's outline builder with your own expertise — accept its H2 structure, then rewrite headings so they don't read like every competitor's."
    ],
    "faqs": [
      {
        "q": "Does Surfer SEO guarantee rankings?",
        "a": "No tool can. Surfer reverse-engineers what top-ranking pages share (terms, structure, length) so your page is competitive on-page. Links and site authority still decide the rest."
      },
      {
        "q": "Is Surfer worth it for a new site?",
        "a": "Only once you're publishing consistently. On a brand-new domain, content volume and backlinks matter more; Surfer shines when you have pages that can realistically compete."
      },
      {
        "q": "Surfer vs Semrush — do I need both?",
        "a": "They overlap little: Semrush is research (keywords, competitors, backlinks), Surfer is on-page optimization while writing. Serious content teams often run both; start with one that matches your gap."
      }
    ],
    "url": "https://surferseo.com"
  },
  {
    "name": "AdCreative.ai",
    "domain": "adcreative.ai",
    "icon": "📢",
    "pricing": "Paid",
    "category": "Marketing",
    "shortDescription": "Generate high-converting ad creatives and banners with AI.",
    "fullDescription": "AdCreative.ai generates high-converting ad banners and creatives by learning from millions of top-performing ads. It provides a conversion score for each creative and connects directly to your Meta and Google ad accounts.",
    "bestFor": [
      "Facebook and Instagram ads",
      "Google Display ads",
      "High-volume creative testing",
      "Performance marketing teams"
    ],
    "steps": [
      "Connect your brand at adcreative.ai and upload your logo and colors.",
      "Describe your product and target audience.",
      "Generate dozens of ad variants and download those with the highest conversion score."
    ],
    "url": "https://adcreative.ai",
    "tips": [
      "Upload your logo and brand colors first so generated ads stay on-brand instead of generic stock looks.",
      "Generate a batch and use the AI's conversion score to shortlist, then human-check the top few before spending.",
      "Feed real product photos where possible — AI-composited backgrounds convert better than fully synthetic scenes.",
      "Export multiple sizes at once for each placement rather than resizing manually."
    ],
    "faqs": [
      {
        "q": "What is AdCreative.ai?",
        "a": "A tool that generates conversion-focused ad creatives and social posts, with AI scoring to predict which designs will perform."
      },
      {
        "q": "Who is it for?",
        "a": "Performance marketers and small businesses running paid social/display ads who need many on-brand creative variants fast."
      }
    ]
  },
  {
    "name": "Buffer",
    "domain": "buffer.com",
    "icon": "📱",
    "pricing": "Freemium",
    "category": "Marketing",
    "shortDescription": "AI-powered social media scheduling and analytics.",
    "fullDescription": "Buffer is a social media management platform with AI-powered features including an AI assistant that suggests post ideas, rewrites copy for different platforms, and analyzes which content drives the most engagement.",
    "bestFor": [
      "Social media scheduling",
      "Multi-platform content management",
      "AI post generation",
      "Analytics and performance tracking"
    ],
    "steps": [
      "Sign up at buffer.com and connect your social accounts.",
      "Use the AI assistant to generate post ideas or rewrite content for each platform.",
      "Schedule your posts and review analytics in the dashboard."
    ],
    "url": "https://buffer.com",
    "tips": [
      "Use the AI Assistant to repurpose one idea into platform-specific versions rather than posting identical text everywhere.",
      "Batch a week of posts in one sitting and let Buffer's queue schedule them — consistency beats volume.",
      "Check per-post analytics to learn your best times, then set the queue to those slots.",
      "Keep the AI as a first-draft tool; a quick human edit for voice is what stops posts sounding generic."
    ],
    "faqs": [
      {
        "q": "What is Buffer?",
        "a": "A social media scheduling tool with an AI assistant for drafting and repurposing posts across platforms like Instagram, X, LinkedIn, and Facebook."
      },
      {
        "q": "What is Buffer best for?",
        "a": "Creators and small businesses who want simple, reliable multi-platform scheduling with light AI help — simpler than enterprise suites."
      }
    ]
  },
  {
    "name": "Mailchimp AI",
    "domain": "mailchimp.com",
    "icon": "📧",
    "pricing": "Freemium",
    "category": "Marketing",
    "shortDescription": "Email marketing platform with AI content suggestions.",
    "fullDescription": "Mailchimp is the world's leading email marketing platform, now with AI features including subject line suggestions, send time optimization, content generation, and predictive audience segmentation.",
    "bestFor": [
      "Email marketing campaigns",
      "Newsletter creation",
      "Audience segmentation",
      "Automated email sequences"
    ],
    "steps": [
      "Sign up at mailchimp.com, free for up to 500 contacts.",
      "Create a campaign and use AI to generate subject lines and body copy.",
      "Set up automated sequences and let AI optimize send times."
    ],
    "url": "https://mailchimp.com",
    "tips": [
      "Use the AI content generator for first-draft subject lines and copy, then personalize for your brand.",
      "Let AI suggest send times and segments — but validate against your own open-rate history.",
      "Start with a proven template and let AI fill it, rather than generating emails from scratch.",
      "A/B test AI-written subject lines against your own — small wins compound across a list."
    ],
    "faqs": [
      {
        "q": "What is Mailchimp AI?",
        "a": "AI features inside Mailchimp for generating email copy, subject lines, send-time optimization, and audience insights."
      },
      {
        "q": "What is Mailchimp best for?",
        "a": "Small businesses and creators running email marketing who want templates, automation, and AI-assisted copy in one platform."
      }
    ]
  },
  {
    "name": "Semrush",
    "domain": "semrush.com",
    "icon": "🔍",
    "pricing": "Paid",
    "category": "Marketing",
    "shortDescription": "Comprehensive AI SEO and marketing platform.",
    "fullDescription": "Semrush is the industry-leading all-in-one SEO and digital marketing platform with AI-powered tools for keyword research, competitor analysis, backlink auditing, content optimization, and PPC campaign management.",
    "bestFor": [
      "Keyword research and tracking",
      "Competitor SEO analysis",
      "Backlink auditing",
      "Content marketing strategy"
    ],
    "steps": [
      "Sign up at semrush.com and enter your domain or competitor's domain.",
      "Explore the Keyword Magic Tool to find high-value keywords.",
      "Use Content Analyzer to audit and improve existing pages."
    ],
    "url": "https://semrush.com",
    "tips": [
      "Start with Keyword Magic Tool and filter by low keyword difficulty — a new site should target long-tail terms it can actually rank for.",
      "Run a Site Audit first; fixing technical errors often unlocks more traffic than new content.",
      "Use the Domain Overview on competitors to reverse-engineer the keywords already sending them traffic.",
      "It's a deep, expensive tool — use the free-trial period intensively and export what you need."
    ],
    "faqs": [
      {
        "q": "Is Semrush worth it for a small site?",
        "a": "Powerful but costly. If budget is tight, run a focused trial to pull keyword and competitor data, or consider cheaper alternatives until traffic justifies the subscription."
      },
      {
        "q": "Semrush vs Ahrefs?",
        "a": "Both are top-tier. Semrush bundles more marketing tools (PPC, social, content); Ahrefs is often praised for backlink data and simplicity. For all-in-one SEO + marketing, Semrush is the broader suite."
      }
    ]
  },
  {
    "name": "Hootsuite",
    "domain": "hootsuite.com",
    "icon": "🦉",
    "pricing": "Paid",
    "category": "Marketing",
    "shortDescription": "AI social media management and scheduling.",
    "fullDescription": "Hootsuite is the enterprise social media management platform with AI-powered caption writing, best-time-to-post recommendations, social listening, and comprehensive analytics across all major platforms.",
    "bestFor": [
      "Enterprise social media management",
      "Social listening and monitoring",
      "Multi-account scheduling",
      "Team collaboration on social"
    ],
    "steps": [
      "Sign up at hootsuite.com and connect your social accounts.",
      "Use OwlyWriter AI to generate captions and post ideas.",
      "Schedule posts at AI-recommended optimal times and monitor performance."
    ],
    "url": "https://hootsuite.com",
    "tips": [
      "Use OwlyWriter AI to draft captions and repurpose top posts, then edit for each platform's voice.",
      "Batch-schedule a week of content in one sitting; consistency drives more growth than volume.",
      "Lean on the unified inbox to reply across platforms in one place instead of app-hopping.",
      "Check best-time-to-post analytics and align your schedule to when your audience is active."
    ],
    "faqs": [
      {
        "q": "What is Hootsuite?",
        "a": "A social media management platform for scheduling, publishing, and analytics across multiple networks, with AI caption writing built in."
      },
      {
        "q": "What is Hootsuite best for?",
        "a": "Businesses and agencies managing multiple social profiles that need scheduling, a unified inbox, and analytics in one dashboard."
      }
    ]
  },
  {
    "name": "Jacquard",
    "domain": "jacquard.com",
    "icon": "🗣️",
    "pricing": "Paid",
    "category": "Marketing",
    "shortDescription": "Create and compare campaign copy under a brand’s writing rules.",
    "fullDescription": "Measure variations against a baseline and keep the audience and offer consistent.",
    "bestFor": [
      "Subject lines",
      "Messaging tests",
      "Brand consistency"
    ],
    "steps": [
      "Choose one campaign and a success metric.",
      "Provide approved product facts and wording constraints.",
      "Test one copy change against your existing version."
    ],
    "url": "https://jacquard.com"
  },
  {
    "name": "Julius AI",
    "domain": "julius.ai",
    "icon": "📊",
    "pricing": "Freemium",
    "category": "Data Analysis",
    "shortDescription": "Chat with your data, upload spreadsheets and get instant analysis.",
    "fullDescription": "Julius AI is a conversational data analysis tool, upload any CSV, Excel, or database and ask questions in plain English. Julius writes and runs the analysis code automatically, generating charts and explaining insights.",
    "bestFor": [
      "Data exploration and analysis",
      "CSV and spreadsheet analysis",
      "Automated chart generation",
      "Non-technical data users"
    ],
    "steps": [
      "Go to julius.ai and upload your CSV or Excel file.",
      "Ask your question in plain English, 'Show monthly revenue trends.'",
      "Julius generates and runs the code, displays charts, and explains the findings."
    ],
    "url": "https://julius.ai",
    "tips": [
      "Upload your CSV or Excel file first, then ask questions in plain English — no formulas needed.",
      "Ask it to show its work; Julius can display the Python it runs so you can verify the analysis.",
      "Request specific chart types ('make a bar chart of X by Y') rather than leaving visualization to chance.",
      "Always sanity-check totals against your raw data — AI analysis is fast but not infallible."
    ],
    "faqs": [
      {
        "q": "What is Julius AI?",
        "a": "An AI data analyst that lets non-technical users analyze spreadsheets and datasets by chatting in plain English, returning charts, stats, and insights."
      },
      {
        "q": "What can Julius AI do?",
        "a": "Clean data, run statistics, build charts, and answer questions about your dataset — like having a data analyst you talk to, without writing code."
      }
    ]
  },
  {
    "name": "Akkio",
    "domain": "akkio.com",
    "icon": "🔢",
    "pricing": "Freemium",
    "category": "Data Analysis",
    "shortDescription": "Analyze campaign data and compare performance across audience segments.",
    "fullDescription": "Compare performance across audience segments using a campaign export. Confirm the reporting window and attribution rules before comparing results.",
    "bestFor": [
      "Predictive analytics without coding",
      "Lead scoring models",
      "Churn prediction",
      "Sales forecasting"
    ],
    "steps": [
      "Use a de-identified campaign report.",
      "Choose a shared metric and date range for both segments.",
      "Reconcile totals against the original export."
    ],
    "url": "https://akkio.com",
    "tips": [
      "Upload clean, labeled historical data — Akkio's no-code models are only as good as the training data you provide.",
      "Start with a well-defined prediction (churn, lead score) rather than an open-ended 'find insights' request.",
      "Validate model accuracy against a held-out sample before trusting predictions for real decisions.",
      "Use its integrations to push predictions directly into your CRM or spreadsheet workflow."
    ],
    "faqs": [
      {
        "q": "What is Akkio best for?",
        "a": "No-code predictive analytics — letting non-data-scientists build and deploy machine learning models on business data."
      },
      {
        "q": "Do I need coding skills for Akkio?",
        "a": "No — it's designed for business users to build predictive models without writing code."
      }
    ]
  },
  {
    "name": "Tableau AI",
    "domain": "tableau.com",
    "icon": "📉",
    "pricing": "Paid",
    "category": "Data Analysis",
    "shortDescription": "AI-powered business intelligence and visualization.",
    "fullDescription": "Tableau is the enterprise standard for business intelligence, now with Tableau AI (Einstein Copilot) for natural language queries, automated insight generation, and predictive analytics, turning complex data into interactive dashboards.",
    "bestFor": [
      "Enterprise business intelligence",
      "Interactive dashboard creation",
      "Natural language data queries",
      "Executive reporting"
    ],
    "steps": [
      "Set up Tableau at tableau.com and connect your data sources.",
      "Use Ask Data to query your data in plain English.",
      "Build interactive dashboards and share with stakeholders."
    ],
    "url": "https://tableau.com",
    "tips": [
      "Start from a clear question about your data — Tableau's AI (Einstein/Pulse) works best with focused goals.",
      "Use Ask Data to query in natural language, then refine the auto-generated viz manually.",
      "Let AI surface anomalies and trends, but validate them against the underlying data before presenting.",
      "Build reusable dashboards rather than one-off charts — Tableau shines at ongoing monitoring."
    ],
    "faqs": [
      {
        "q": "What is Tableau AI?",
        "a": "AI features built into Tableau (Salesforce's analytics platform) that surface insights, answer natural-language questions, and explain trends in your data."
      },
      {
        "q": "Who is Tableau for?",
        "a": "Businesses and analysts who need powerful, shareable dashboards and business intelligence at scale."
      }
    ]
  },
  {
    "name": "Obviously AI",
    "domain": "obviously.ai",
    "icon": "💡",
    "pricing": "Freemium",
    "category": "Data Analysis",
    "shortDescription": "No-code AI predictions from any dataset.",
    "fullDescription": "Obviously AI enables non-technical users to build predictive AI models from any dataset in minutes. Upload a spreadsheet, choose what you want to predict, and get a deployed model with plain-English explanations of the key factors.",
    "bestFor": [
      "Business predictions without coding",
      "Customer behavior modeling",
      "Inventory and demand forecasting",
      "Marketing attribution"
    ],
    "steps": [
      "Go to obviously.ai and upload your dataset.",
      "Select the column you want to predict.",
      "Click Train and review the accuracy, then deploy via API or integration."
    ],
    "url": "https://obviously.ai",
    "tips": [
      "Upload a spreadsheet and select the column you want to predict — it auto-builds the model, no data science needed.",
      "Use its 'what-if' simulation to test how changing inputs affects predicted outcomes before acting.",
      "Validate against known outcomes first (backtesting) to build trust in predictions before relying on them.",
      "Keep training data recent — predictive models drift as real-world patterns change."
    ],
    "faqs": [
      {
        "q": "What is Obviously AI best for?",
        "a": "No-code predictive analytics for business teams — forecasting, churn prediction, and lead scoring from spreadsheet data."
      },
      {
        "q": "Do I need to know machine learning?",
        "a": "No — it's built specifically so non-technical users can build predictive models from data they already have."
      }
    ]
  },
  {
    "name": "Gamma",
    "domain": "gamma.app",
    "icon": "🖥️",
    "pricing": "Freemium",
    "category": "Presentations",
    "shortDescription": "AI presentation builder that generates beautiful decks instantly.",
    "fullDescription": "Gamma creates stunning presentations, documents, and web pages from a text prompt in under a minute. Unlike traditional slide software, Gamma's format is flexible and responsive, and its AI can redesign entire decks with one click.",
    "bestFor": [
      "Business presentations",
      "Pitch decks",
      "Quick visual reports",
      "Replacing traditional PowerPoint"
    ],
    "steps": [
      "Go to gamma.app and sign in for free.",
      "Paste your outline or type a topic and let Gamma generate the deck.",
      "Edit any slide with the AI-assisted editor inline."
    ],
    "url": "https://gamma.app",
    "tips": [
      "Start from a prompt or paste an outline — Gamma generates a full deck, then refine, rather than building slide by slide.",
      "Use 'Restyle' to instantly try new themes without redoing content; keeps design consistent for free.",
      "Keep one idea per card; Gamma's format rewards short, scannable content over dense slides.",
      "Export to PDF or PowerPoint when a client needs a traditional file, but the live web version usually looks best."
    ],
    "faqs": [
      {
        "q": "What is Gamma best for?",
        "a": "Fast, good-looking decks, one-pagers, and simple web pages from a prompt — ideal for pitches, internal updates, and content that would take hours in PowerPoint."
      },
      {
        "q": "Gamma vs PowerPoint?",
        "a": "Gamma is faster for getting to a polished draft and looks modern by default, but offers less fine-grained control than PowerPoint. Many people draft in Gamma, then export if precise formatting is required."
      }
    ]
  },
  {
    "name": "Beautiful.ai",
    "domain": "beautiful.ai",
    "icon": "✨",
    "pricing": "Freemium",
    "category": "Presentations",
    "shortDescription": "Smart slide designer that auto-formats as you type.",
    "fullDescription": "Beautiful.ai's Smart Slides automatically adjust layouts, resize elements, and maintain visual consistency as you add content, eliminating the tedious manual formatting that slows down traditional slide creation.",
    "bestFor": [
      "Corporate and team presentations",
      "Polished professional slides",
      "Consistent slide formatting",
      "Executive reports"
    ],
    "steps": [
      "Sign up at beautiful.ai and choose a template.",
      "Add your content, Smart Slides adjust layouts automatically.",
      "Share a link or export as PDF or PPTX."
    ],
    "tips": [
      "Start from a Smart Template deck, not a blank one — the value is the pre-built slide logic, and blank decks recreate PowerPoint friction.",
      "Feed DesignerBot your outline (not a one-liner) — a 10-bullet outline produces a coherent deck; 'make me a pitch deck' produces filler.",
      "Resist manual pixel-pushing: adjust via the layout controls. Fighting the auto-layout is the #1 new-user mistake — the constraint IS the product.",
      "Set your Theme (colors, fonts, logo) before generating anything; every slide then lands on-brand automatically."
    ],
    "faqs": [
      {
        "q": "Can I export to PowerPoint?",
        "a": "Yes — decks export to PPTX and PDF, though some animated/smart elements flatten in the export. Present from Beautiful.ai when you can."
      }
    ],
    "url": "https://beautiful.ai"
  },
  {
    "name": "SlidesAI",
    "domain": "slidesai.io",
    "icon": "📑",
    "pricing": "Freemium",
    "category": "Presentations",
    "shortDescription": "AI that creates presentations from text.",
    "fullDescription": "SlidesAI is a Google Slides add-on that generates complete presentations directly in Google Slides from any text, blog posts, meeting notes, outlines. It creates slides with appropriate layouts and visuals automatically.",
    "bestFor": [
      "Google Slides integration",
      "Converting text to slides",
      "Quick presentation creation",
      "Google Workspace users"
    ],
    "steps": [
      "Install SlidesAI from the Google Workspace Marketplace.",
      "Open a Google Slides presentation and go to Extensions > SlidesAI.",
      "Paste your text and click Generate, slides are created instantly."
    ],
    "url": "https://slidesai.io",
    "tips": [
      "Paste finished text, not bullets — SlidesAI structures your prose into slides better than fragments.",
      "Pick the presentation type (educational, sales, pitch) first; it changes layout and tone.",
      "Cap at ~10 slides per generation, then run a second pass for appendices.",
      "Always review data slides — AI layout is good, but numbers need your verification."
    ],
    "faqs": [
      {
        "q": "What is SlidesAI?",
        "a": "A Google Slides add-on that turns pasted text into a structured, designed presentation automatically."
      },
      {
        "q": "Does it work with PowerPoint?",
        "a": "It's built for Google Slides; export from Slides to PowerPoint afterward if needed."
      }
    ]
  },
  {
    "name": "Decktopus",
    "domain": "decktopus.com",
    "icon": "🎴",
    "pricing": "Freemium",
    "category": "Presentations",
    "shortDescription": "AI presentation builder with smart design.",
    "fullDescription": "Decktopus is an AI presentation builder that creates fully designed slide decks from a topic and audience description. It includes smart layouts, stock imagery, icon libraries, and AI-generated talking points for each slide.",
    "bestFor": [
      "Fast professional presentations",
      "Smart design automation",
      "Presenter notes generation",
      "Beginner presenters"
    ],
    "steps": [
      "Go to decktopus.com and describe your presentation topic and audience.",
      "AI generates a complete deck with layouts, images, and talking points.",
      "Customize colors, fonts, and content, then present directly or export."
    ],
    "url": "https://decktopus.com",
    "tips": [
      "Answer the setup questions thoughtfully — audience and goal drive the whole generated structure.",
      "Use built-in forms and embeds to make decks interactive (lead capture inside the deck).",
      "Swap the AI images for your real product shots before sharing externally.",
      "Duplicate a winning deck as a template for the next pitch instead of regenerating."
    ],
    "faqs": [
      {
        "q": "What is Decktopus?",
        "a": "An AI presentation builder that generates complete decks from a few questions, with built-in forms, embeds, and sharing analytics."
      },
      {
        "q": "What makes it different from PowerPoint?",
        "a": "It's web-first with guided AI creation, interactive elements, and view analytics — less manual design, more guided output."
      }
    ]
  },
  {
    "name": "MagicSlides",
    "domain": "magicslides.app",
    "icon": "🪄",
    "pricing": "Freemium",
    "category": "Presentations",
    "shortDescription": "Create Google Slides with AI instantly.",
    "fullDescription": "MagicSlides is a Google Slides add-on that generates complete slide decks from a topic in seconds. Enter a title, choose a number of slides, and AI creates a fully formatted presentation with relevant content.",
    "bestFor": [
      "Instant Google Slides creation",
      "Quick topic presentations",
      "Google Workspace integration",
      "Students and educators"
    ],
    "steps": [
      "Install MagicSlides from the Google Workspace Marketplace.",
      "Go to Extensions > MagicSlides and enter your topic.",
      "Choose the number of slides and click Generate, done in seconds."
    ],
    "url": "https://magicslides.app",
    "tips": [
      "Paste a topic or existing content and let it generate a full outline first — refine structure before worrying about visuals.",
      "Use its YouTube-to-slides and PDF-to-slides features to turn existing material into decks fast.",
      "Swap in your own images for anything customer-facing; default visuals are generic.",
      "Export early and often to Google Slides/PowerPoint so you can polish manually alongside AI generation."
    ],
    "faqs": [
      {
        "q": "What is MagicSlides best for?",
        "a": "Turning text, topics, YouTube videos, or PDFs into a presentation automatically, especially inside Google Slides."
      },
      {
        "q": "How is it different from Gamma?",
        "a": "MagicSlides works as a Google Slides add-on and emphasizes converting existing content formats (PDF, YouTube) into slides."
      }
    ]
  },
  {
    "name": "Intercom AI",
    "domain": "intercom.com",
    "icon": "💬",
    "pricing": "Paid",
    "category": "Customer Support",
    "shortDescription": "AI support agent trained on your docs, resolves queries 24/7.",
    "fullDescription": "Fin by Intercom is an AI support agent that resolves 50%+ of customer queries automatically by learning from your help center documentation. It handles complex multi-turn conversations and seamlessly escalates to human agents.",
    "bestFor": [
      "Automated customer support",
      "Help center Q&A",
      "Ticket deflection",
      "24/7 support coverage"
    ],
    "steps": [
      "Set up Intercom at intercom.com and connect your help center.",
      "Enable Fin in Inbox settings, it auto-responds to conversations.",
      "Review resolutions in the dashboard and add missing answers."
    ],
    "url": "https://intercom.com/fin",
    "tips": [
      "Feed Fin (Intercom's AI agent) your help docs — its answer quality depends entirely on your knowledge base.",
      "Set clear handoff rules so complex or upset customers reach a human fast.",
      "Track resolution rate, not just deflection — the goal is solving issues, not dodging them.",
      "Review AI conversations weekly and add missing answers to your docs to close gaps."
    ],
    "faqs": [
      {
        "q": "What is Intercom AI?",
        "a": "Intercom's AI customer-service suite, including the Fin AI agent that resolves support questions automatically using your help content."
      },
      {
        "q": "Can Intercom's AI replace support agents?",
        "a": "It resolves a large share of routine tickets automatically, but complex cases still need humans — the best setup blends Fin with easy agent handoff."
      }
    ]
  },
  {
    "name": "Tidio",
    "domain": "tidio.com",
    "icon": "🤝",
    "pricing": "Freemium",
    "category": "Customer Support",
    "shortDescription": "AI chatbot for e-commerce that qualifies leads and supports customers.",
    "fullDescription": "Tidio is an AI-powered chat platform for e-commerce with Lyro AI, a conversational bot that handles customer queries, tracks orders, processes refunds, and qualifies leads, all without human intervention.",
    "bestFor": [
      "E-commerce customer support",
      "Lead qualification",
      "Order tracking automation",
      "Small business live chat"
    ],
    "steps": [
      "Install Tidio at tidio.com by pasting a snippet on your site.",
      "Enable Lyro AI and connect your FAQ, it learns common questions automatically.",
      "Set escalation rules so complex queries route to live agents."
    ],
    "url": "https://tidio.com",
    "tips": [
      "Set up Lyro (Tidio's AI) with your FAQs and product info so it answers accurately out of the box.",
      "Use pre-built e-commerce flows for cart recovery and order status — Tidio is tuned for online stores.",
      "Keep a visible 'talk to a human' option to avoid frustrating shoppers on edge cases."
    ],
    "faqs": [
      {
        "q": "What is Tidio?",
        "a": "A customer-service and chatbot platform with the Lyro AI agent, popular with small and e-commerce businesses for live chat and automated support."
      },
      {
        "q": "Is Tidio good for e-commerce?",
        "a": "Yes — it's one of the most popular picks for online stores, with built-in flows for cart recovery, order updates, and product questions."
      }
    ]
  },
  {
    "name": "Drift",
    "domain": "drift.com",
    "icon": "💼",
    "pricing": "Freemium",
    "category": "Customer Support",
    "shortDescription": "AI chatbot that qualifies leads and books meetings automatically.",
    "fullDescription": "Drift is a conversational marketing platform with AI chatbots that qualify inbound leads, answer product questions, and book sales meetings automatically, turning website visitors into pipeline.",
    "bestFor": [
      "B2B lead qualification",
      "Automated meeting booking",
      "Sales pipeline generation",
      "Conversational marketing"
    ],
    "steps": [
      "Set up Drift at drift.com and install the website widget.",
      "Configure your chatbot playbooks to qualify leads automatically.",
      "Connect your calendar so Drift books meetings directly."
    ],
    "url": "https://www.salesloft.com/platform/drift/",
    "tips": [
      "Route by intent: book meetings for buyers, docs for support — don't send everyone to sales.",
      "Set working-hours handoff rules so humans grab hot leads live when available.",
      "Review chat transcripts weekly; they're free voice-of-customer research."
    ],
    "faqs": [
      {
        "q": "What is Drift?",
        "a": "A conversational marketing platform with AI chatbots that qualify leads, book meetings, and route buyers on B2B websites."
      },
      {
        "q": "Who is Drift for?",
        "a": "B2B marketing and sales teams that want the website to convert visitors into booked meetings automatically."
      }
    ]
  },
  {
    "name": "Zendesk AI",
    "domain": "zendesk.com",
    "icon": "🎫",
    "pricing": "Paid",
    "category": "Customer Support",
    "shortDescription": "AI-powered customer support with smart ticket routing.",
    "fullDescription": "Zendesk AI enhances the leading customer support platform with intelligent ticket triage, smart auto-responses, sentiment analysis, agent assist suggestions, and predictive customer satisfaction scoring.",
    "bestFor": [
      "Enterprise customer support",
      "Smart ticket routing",
      "Agent productivity",
      "Support analytics"
    ],
    "steps": [
      "Set up Zendesk at zendesk.com and import your help content.",
      "Enable AI triage to automatically categorize and route incoming tickets.",
      "Use Agent Assist to get AI-suggested replies that agents can send with one click."
    ],
    "url": "https://zendesk.com",
    "tips": [
      "Train the AI on your existing tickets and help center so it matches your real support patterns.",
      "Use AI to auto-triage and route tickets — it saves agents time even when it doesn't fully resolve.",
      "Monitor AI suggestions before full automation; roll out gradually to protect CSAT.",
      "Keep your help center current — the AI is only as good as the content behind it."
    ],
    "faqs": [
      {
        "q": "What is Zendesk AI?",
        "a": "AI features in the Zendesk support platform that automate ticket triage, suggest replies, and power AI agents for large support teams."
      },
      {
        "q": "Who is Zendesk AI for?",
        "a": "Larger support organizations that need scalable ticketing, routing, and AI-assisted resolution across many agents."
      }
    ]
  },
  {
    "name": "Freshdesk AI",
    "domain": "freshdesk.com",
    "icon": "🌿",
    "pricing": "Freemium",
    "category": "Customer Support",
    "shortDescription": "AI customer support with smart routing.",
    "fullDescription": "Freshdesk AI uses Freddy AI to power intelligent ticket routing, auto-resolution of common queries, agent assistance, and predictive analytics, making it a cost-effective Zendesk alternative with a generous free tier.",
    "bestFor": [
      "SMB customer support",
      "Automated ticket resolution",
      "Agent assist features",
      "Free-tier customer service"
    ],
    "steps": [
      "Sign up at freshdesk.com, free for up to 10 agents.",
      "Enable Freddy AI in settings to activate smart routing and auto-responses.",
      "Review the AI's suggestions in the dashboard and approve or train it further."
    ],
    "url": "https://freshdesk.com",
    "tips": [
      "Feed Freddy AI your knowledge base first — answer quality tracks your docs quality.",
      "Start with agent-assist (suggested replies) before enabling full auto-resolution.",
      "Use auto-triage to route and prioritize tickets; it's the quickest win.",
      "Track deflection AND satisfaction — resolving fast but badly costs more later."
    ],
    "faqs": [
      {
        "q": "What is Freshdesk AI?",
        "a": "Freddy AI inside Freshdesk: auto-replies, agent assist, ticket triage, and summaries for customer support teams."
      }
    ]
  },
  {
    "name": "Forethought",
    "domain": "forethought.ai",
    "icon": "🧠",
    "pricing": "Paid",
    "category": "Customer Support",
    "shortDescription": "AI that resolves support tickets automatically.",
    "fullDescription": "Forethought is an AI platform for customer support automation that triages, routes, and resolves support tickets automatically. Its Solve product deflects tickets before they reach agents; Triage routes complex ones intelligently.",
    "bestFor": [
      "High-volume ticket deflection",
      "Support automation",
      "Agent workflow optimization",
      "Enterprise support teams"
    ],
    "steps": [
      "Contact Forethought at forethought.ai to start a trial.",
      "Connect your existing support platform (Zendesk, Salesforce, etc.).",
      "Deploy Solve for deflection and Triage for intelligent routing."
    ],
    "url": "https://forethought.ai",
    "tips": [
      "Feed it historical tickets, not just docs — its triage and routing models learn best from real past resolutions.",
      "Start with agent-assist (suggested responses) before enabling full autonomous resolution on sensitive queues.",
      "Use its predictive routing to send tickets to the right team/agent automatically, not just deflect simple ones.",
      "Review deflected-vs-escalated ratios monthly to tune where automation should and shouldn't apply."
    ],
    "faqs": [
      {
        "q": "What is Forethought?",
        "a": "An AI customer support platform for enterprise teams, offering ticket triage, routing, and automated resolution."
      },
      {
        "q": "Who is Forethought for?",
        "a": "Larger support organizations that need AI-assisted triage and resolution across high ticket volumes."
      }
    ]
  },
  {
    "name": "Ada",
    "domain": "ada.cx",
    "icon": "🤖",
    "pricing": "Paid",
    "category": "Customer Support",
    "shortDescription": "AI customer service automation platform.",
    "fullDescription": "Ada is an AI customer service automation platform that handles millions of customer interactions across chat, email, and voice. It integrates with your existing systems to resolve queries end-to-end without human intervention.",
    "bestFor": [
      "Enterprise-scale automation",
      "Omnichannel support",
      "Self-service customer resolution",
      "Reducing support costs"
    ],
    "steps": [
      "Contact Ada at ada.cx to begin onboarding.",
      "Connect Ada to your knowledge base, CRM, and support systems.",
      "Configure automation flows and go live across all support channels."
    ],
    "url": "https://ada.cx",
    "tips": [
      "Train Ada's AI agent on your help center and past resolved tickets before launch — output quality tracks input quality closely.",
      "Start with a narrow set of use cases (order status, returns) and expand scope once resolution rates are solid.",
      "Set clear escalation triggers so frustrated or high-value customers reach a human fast.",
      "Review conversation analytics weekly to spot gaps in your knowledge base."
    ],
    "faqs": [
      {
        "q": "What is Ada?",
        "a": "An enterprise AI customer service platform that automates conversations across chat, email, and voice using your own knowledge base."
      },
      {
        "q": "Who is Ada for?",
        "a": "Larger companies wanting to automate a significant share of customer service conversations across channels."
      }
    ]
  },
  {
    "name": "Workday AI",
    "domain": "workday.com",
    "icon": "👔",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI-powered HR and workforce management.",
    "fullDescription": "Workday AI embeds machine learning throughout its HR platform, skills inference, succession planning, attrition prediction, pay equity analysis, and intelligent talent recommendations, helping large enterprises make data-driven people decisions.",
    "bestFor": [
      "Enterprise HR management",
      "Workforce planning",
      "Skills and succession planning",
      "Pay equity analysis"
    ],
    "steps": [
      "Contact Workday at workday.com to arrange an enterprise demo.",
      "Work with implementation partners to connect your HR data.",
      "Use AI-powered dashboards for skills gaps, attrition risk, and planning."
    ],
    "url": "https://workday.com",
    "tips": [
      "Use its skills-matching features to surface internal candidates before posting externally — often the fastest fill.",
      "Let AI flag anomalies in payroll/finance data for review rather than manually auditing every line.",
      "Configure recommendations conservatively at first; HR/finance AI suggestions should support, not replace, human judgment on sensitive decisions.",
      "Use built-in analytics dashboards to spot workforce trends before they become problems."
    ],
    "faqs": [
      {
        "q": "What is Workday AI?",
        "a": "AI capabilities embedded in the Workday HR and finance platform — skills matching, anomaly detection, and predictive analytics for enterprise operations."
      },
      {
        "q": "Who uses Workday AI?",
        "a": "Large and mid-size organizations already running Workday for HR and finance operations."
      }
    ]
  },
  {
    "name": "HireVue",
    "domain": "hirevue.com",
    "icon": "🎥",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI video interviewing and assessment platform.",
    "fullDescription": "HireVue is an AI video interviewing platform that lets candidates record interviews on their schedule. Its AI analyzes responses for job-relevant competencies, reducing screening time by up to 90% and improving quality of hire.",
    "bestFor": [
      "High-volume candidate screening",
      "Structured video interviews",
      "Competency-based assessment",
      "Reducing time-to-hire"
    ],
    "steps": [
      "Contact HireVue at hirevue.com to set up your account.",
      "Build structured interview guides with AI-suggested competency questions.",
      "Send video interview invitations, candidates complete on their schedule."
    ],
    "url": "https://hirevue.com",
    "tips": [
      "Standardize your interview questions across candidates — HireVue's AI scoring is most defensible when every candidate faces the same structured process.",
      "Use assessment results as one data point alongside human interviews, not a sole hiring decision.",
      "Review for adverse impact regularly; AI hiring tools carry real bias and compliance risk if unchecked.",
      "Communicate clearly to candidates that AI is involved in the process, for transparency and trust."
    ],
    "faqs": [
      {
        "q": "What is HireVue?",
        "a": "A hiring platform using AI-assisted video interviews and assessments to help large employers screen candidates at scale."
      },
      {
        "q": "Is AI hiring assessment fair?",
        "a": "It depends heavily on implementation — audit for bias regularly and use AI scoring as one input alongside human review, not the sole decision-maker."
      }
    ]
  },
  {
    "name": "Paradox",
    "domain": "paradox.ai",
    "icon": "🤖",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI recruiting assistant named Olivia.",
    "fullDescription": "Paradox's AI assistant Olivia automates high-volume recruiting tasks, screening candidates via conversational chat, scheduling interviews, sending reminders, and onboarding new hires, all through a natural language interface on any messaging platform.",
    "bestFor": [
      "High-volume recruiting automation",
      "Candidate screening at scale",
      "Interview scheduling automation",
      "Retail and hospitality hiring"
    ],
    "steps": [
      "Contact Paradox at paradox.ai to configure Olivia for your hiring process.",
      "Define screening questions and scheduling rules.",
      "Candidates interact with Olivia via SMS, WhatsApp, or your career site."
    ],
    "url": "https://paradox.ai",
    "tips": [
      "Let the conversational assistant (Olivia) handle scheduling and FAQs so recruiters focus on evaluating candidates.",
      "Use it for high-volume, hourly, or frontline hiring where speed matters most — that's its core strength.",
      "Configure screening questions carefully; the AI chat's questions directly shape your candidate funnel.",
      "Review conversation transcripts periodically to ensure tone matches your employer brand."
    ],
    "faqs": [
      {
        "q": "What is Paradox?",
        "a": "A conversational AI recruiting assistant (built around 'Olivia') that handles candidate screening, scheduling, and FAQs, aimed at high-volume hiring."
      },
      {
        "q": "Who is Paradox best for?",
        "a": "Employers hiring at scale, especially hourly and frontline roles, who need fast, automated candidate communication."
      }
    ]
  },
  {
    "name": "Juicebox",
    "domain": "juicebox.ai",
    "icon": "🎣",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "Search for candidates using job requirements and review potential matches.",
    "fullDescription": "Decide on job-related criteria in advance. Check evidence manually and avoid using protected characteristics as filters.",
    "bestFor": [
      "Candidate sourcing",
      "Shortlist review",
      "Recruiter outreach"
    ],
    "steps": [
      "Write the skills required for the role.",
      "Check a small sample of results against those criteria.",
      "Verify qualifications and review each message before sending."
    ],
    "url": "https://juicebox.ai"
  },
  {
    "name": "Zest AI",
    "domain": "zest.ai",
    "icon": "💳",
    "pricing": "Paid",
    "category": "Finance",
    "shortDescription": "AI credit underwriting platform.",
    "fullDescription": "Zest AI is an AI-powered credit underwriting platform that helps lenders approve more good loans and fewer bad ones. Its machine learning models analyze thousands of variables to score creditworthiness more accurately than traditional FICO-based approaches.",
    "bestFor": [
      "Credit risk modeling",
      "Loan origination optimization",
      "Fair lending compliance",
      "Alternative credit scoring"
    ],
    "steps": [
      "Contact Zest AI at zest.ai to arrange a demo.",
      "Connect your loan data for model training.",
      "Deploy the AI model alongside your existing underwriting workflow."
    ],
    "url": "https://zest.ai",
    "tips": [
      "Feed it your historical loan performance data — Zest's underwriting models are only as fair and accurate as the data trained on.",
      "Use its explainability reports to justify credit decisions to regulators and customers, not just the raw score.",
      "Audit for disparate impact regularly; automated credit decisions carry real fair-lending compliance risk.",
      "Start with a pilot portfolio before rolling AI underwriting across your full loan book."
    ],
    "faqs": [
      {
        "q": "What is Zest AI?",
        "a": "An AI credit underwriting platform that helps lenders make more accurate, explainable lending decisions using machine learning."
      },
      {
        "q": "Who uses Zest AI?",
        "a": "Banks, credit unions, and lenders wanting AI-assisted underwriting with explainability for compliance."
      }
    ]
  },
  {
    "name": "Domo",
    "domain": "domo.com",
    "icon": "📊",
    "pricing": "Paid",
    "category": "Finance",
    "shortDescription": "AI business intelligence platform.",
    "fullDescription": "Domo is a cloud-based business intelligence platform with AI-powered data visualization, natural language queries, and predictive analytics. It connects to 1,000+ data sources and delivers real-time dashboards for finance, operations, and sales.",
    "bestFor": [
      "Real-time business dashboards",
      "CFO and finance reporting",
      "Multi-source data integration",
      "Executive decision-making"
    ],
    "steps": [
      "Contact Domo at domo.com to set up your account.",
      "Connect your data sources, ERP, CRM, spreadsheets, databases.",
      "Build dashboards and use AI-powered Ask Data to query in plain English."
    ],
    "url": "https://domo.com",
    "tips": [
      "Connect your core data sources first (CRM, finance, product analytics) — Domo's AI insights are only as good as connected data.",
      "Use its natural-language query feature to ask business questions directly instead of building charts manually.",
      "Set up alerts on key metrics so AI flags anomalies before you'd notice them in a dashboard.",
      "Start with a few key dashboards rather than trying to centralize everything on day one."
    ],
    "faqs": [
      {
        "q": "What is Domo?",
        "a": "A business intelligence and data platform with AI features for natural-language queries, automated insights, and dashboarding."
      },
      {
        "q": "Who is Domo for?",
        "a": "Businesses that want a centralized BI platform combining many data sources with AI-assisted analysis."
      }
    ]
  },
  {
    "name": "Vic.ai",
    "domain": "vic.ai",
    "icon": "🧾",
    "pricing": "Paid",
    "category": "Finance",
    "shortDescription": "AI accounts payable automation.",
    "fullDescription": "Vic.ai is an AI-powered accounts payable automation platform that extracts invoice data, codes GL accounts, routes for approval, and processes payments automatically, eliminating manual AP work and reducing processing costs.",
    "bestFor": [
      "Invoice processing automation",
      "GL coding automation",
      "AP workflow management",
      "Finance team efficiency"
    ],
    "steps": [
      "Contact Vic.ai at vic.ai to start the onboarding process.",
      "Connect your ERP (SAP, Oracle, NetSuite, etc.).",
      "Feed invoices to Vic.ai, it extracts, codes, and routes them automatically."
    ],
    "url": "https://vic.ai",
    "tips": [
      "Let it auto-code and approve routine, low-risk invoices while routing exceptions to humans — that split is where it saves the most time.",
      "Feed it historical approval patterns so its confidence scoring reflects how your team actually decides.",
      "Monitor its accuracy on vendor coding monthly and correct systematic errors early.",
      "Use it to speed close, not just data entry — faster invoice processing shortens your monthly close cycle."
    ],
    "faqs": [
      {
        "q": "What is Vic.ai?",
        "a": "An AI-powered accounts payable platform that automates invoice processing, coding, and approval for finance teams."
      },
      {
        "q": "Who is Vic.ai for?",
        "a": "Mid-size and larger companies with significant invoice volume looking to automate accounts payable."
      }
    ]
  },
  {
    "name": "Rytr",
    "domain": "rytr.me",
    "icon": "✍️",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "Organize contacts and plan follow-ups after conversations.",
    "fullDescription": "Keep the context of a relationship separate from any proposed message. Review reminders and dates before relying on them.",
    "bestFor": [
      "Contact notes",
      "Follow-up planning",
      "Meeting reminders"
    ],
    "steps": [
      "Add a test contact and a short note.",
      "Set a reminder tied to the next agreed step.",
      "Review the note and confirm the timing before sending a message."
    ],
    "url": "https://rytr.me"
  },
  {
    "name": "Hypotenuse AI",
    "domain": "hypotenuse.ai",
    "icon": "🛒",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "AI content writer for e-commerce product descriptions.",
    "fullDescription": "Hypotenuse AI specialises in bulk e-commerce content — generate hundreds of unique, SEO-optimised product descriptions from a spreadsheet in minutes. It also writes blog posts, ad copy, and social content with brand voice controls.",
    "bestFor": [
      "Bulk product description generation",
      "E-commerce SEO content",
      "Brand-consistent copywriting",
      "Catalog content at scale"
    ],
    "steps": [
      "Sign up at hypotenuse.ai and set your brand voice.",
      "Upload a CSV of product names and attributes.",
      "Generate descriptions in bulk and export back to your platform."
    ],
    "url": "https://hypotenuse.ai",
    "tips": [
      "Bulk-generate product descriptions from a CSV — its killer feature for e-commerce catalogs.",
      "Set your brand voice and banned-words list before batch runs to avoid mass edits.",
      "Use the SEO mode with your target keyword per product; thin identical copy hurts rankings.",
      "Spot-check ~10% of every batch; fix patterns, then regenerate the rest."
    ],
    "faqs": [
      {
        "q": "What is Hypotenuse AI?",
        "a": "An AI writer focused on e-commerce: bulk product descriptions, SEO blog content, and brand-voice controls."
      },
      {
        "q": "What is it best for?",
        "a": "Stores with large catalogs needing hundreds of unique, on-brand product descriptions fast."
      }
    ]
  },
  {
    "name": "Longshot AI",
    "domain": "longshot.ai",
    "icon": "📰",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "Draft long articles and identify factual claims to check before publication.",
    "fullDescription": "Longshot AI differentiates itself by grounding content in real-time web research, reducing hallucinations in long-form blog posts and articles. It includes a fact-checking layer that cites sources, making it suited for authoritative SEO content.",
    "bestFor": [
      "Factually accurate blog posts",
      "Research-backed articles",
      "SEO long-form content",
      "Reducing AI hallucinations"
    ],
    "steps": [
      "Create an account at longshot.ai.",
      "Enter your topic and let FactGPT pull in real-time research sources.",
      "Generate the full article and verify citations before publishing."
    ],
    "url": "https://longshot.ai",
    "tips": [
      "Use Fact-GPT to pull claims with sources, then verify the links yourself before publishing.",
      "Run the blog workflow end-to-end (research → outline → draft → optimize) instead of ad-hoc prompts.",
      "Set the semantic SEO score target and revise until you clear it.",
      "Insert your own experience and examples — factual scaffolding still needs a human voice."
    ],
    "faqs": [
      {
        "q": "What is Longshot AI?",
        "a": "A long-form AI writer focused on factual accuracy, with research-backed claims, citations, and SEO optimization."
      },
      {
        "q": "Who is it for?",
        "a": "Bloggers and content teams who need long-form articles that survive fact-checking."
      }
    ]
  },
  {
    "name": "Ink Editor",
    "domain": "inkforall.com",
    "icon": "🖋️",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "SEO-optimized AI writing assistant.",
    "fullDescription": "INK Editor combines AI writing with an SEO co-pilot that scores your content in real time against top-ranking pages. It suggests keyword usage, structure improvements, and readability fixes as you write, helping you rank without switching tools.",
    "bestFor": [
      "SEO content writing",
      "Real-time keyword optimisation",
      "Blog posts and landing pages",
      "Content scoring and improvement"
    ],
    "steps": [
      "Download the INK desktop app or use the web editor at inkforall.com.",
      "Enter your target keyword and start writing.",
      "Follow the SEO score panel to hit the recommended keyword and structure targets."
    ],
    "url": "https://inkforall.com",
    "tips": [
      "Watch the SEO score as you write — it grades against live top-ranking pages for your keyword.",
      "Use the shield/content protection check for AI-detection and plagiarism risk before publishing.",
      "Start from keyword research inside INK so the article targets a winnable phrase.",
      "Rewrite intro and conclusion by hand; those benefit most from human voice."
    ],
    "faqs": [
      {
        "q": "What is INK Editor?",
        "a": "An SEO-focused AI writing suite that optimizes content against live SERP competitors as you write."
      },
      {
        "q": "What makes INK different?",
        "a": "Real-time SEO scoring while drafting, not as a separate post-write audit."
      }
    ]
  },
  {
    "name": "TextCortex",
    "domain": "textcortex.com",
    "icon": "🧠",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "AI writing assistant with browser extension.",
    "fullDescription": "TextCortex is an AI writing assistant with a browser extension that works across 4,000+ apps — Gmail, Notion, LinkedIn, and more. Its Zeno AI persona can be trained on your own documents to match your exact writing style.",
    "bestFor": [
      "Writing anywhere in the browser",
      "Brand voice personalisation",
      "Email and document drafting",
      "Multi-platform content creation"
    ],
    "steps": [
      "Install the TextCortex extension from textcortex.com.",
      "Highlight any text and press the shortcut to rewrite, expand, or translate.",
      "Train your custom persona by uploading your own writing samples."
    ],
    "url": "https://textcortex.com",
    "tips": [
      "Install the browser extension so it works everywhere you write — email, docs, social.",
      "Set up your persona/knowledge base so output matches your voice and facts.",
      "Use it for rewriting and expanding rather than generating from zero — that's where it's strongest.",
      "Keep a human edit pass; AI drafts are a starting point, not a final send."
    ],
    "faqs": [
      {
        "q": "What is TextCortex?",
        "a": "An AI writing assistant with a browser extension that drafts, rewrites, and summarizes text across the web, plus a customizable knowledge base."
      },
      {
        "q": "What is TextCortex best for?",
        "a": "Writers who want AI help inside every app via a browser extension, rather than switching to a separate tool."
      }
    ]
  },
  {
    "name": "ProWritingAid",
    "domain": "prowritingaid.com",
    "icon": "📋",
    "pricing": "Freemium",
    "category": "Writing",
    "shortDescription": "In-depth grammar and style checker for authors.",
    "fullDescription": "ProWritingAid goes deeper than Grammarly with 25+ detailed writing reports covering style, pacing, dialogue, overused words, clichés, and sentence length variation. It integrates with Word, Google Docs, Scrivener, and Chrome.",
    "bestFor": [
      "Authors and novelists",
      "Academic writing",
      "Deep style analysis",
      "Scrivener and Word integration"
    ],
    "steps": [
      "Install the ProWritingAid app or browser extension at prowritingaid.com.",
      "Paste your document or write directly in the editor.",
      "Run the Summary Report for an overview, then explore individual reports for specific issues."
    ],
    "url": "https://prowritingaid.com",
    "tips": [
      "Run the full 20+ reports on one representative chapter to find your personal weaknesses (echoes, sticky sentences, pacing), then use the realtime checker day-to-day.",
      "Fiction writers: turn on genre-specific style suggestions — advice differs meaningfully between thriller and literary settings.",
      "Use it in Scrivener/Word/Google Docs via integrations rather than pasting — context switching kills editing momentum."
    ],
    "faqs": [
      {
        "q": "ProWritingAid vs Grammarly?",
        "a": "Grammarly is faster and cleaner for everyday business writing; ProWritingAid goes deeper for long-form and fiction — style reports, overused words, pacing analysis. Novelists overwhelmingly prefer ProWritingAid; email-writers prefer Grammarly."
      },
      {
        "q": "Does ProWritingAid rewrite with AI?",
        "a": "Yes — Rephrase and AI Sparks add generative rewriting on top of its classic analysis reports, though its core identity remains analysis-driven self-editing rather than auto-writing."
      }
    ]
  },
  {
    "name": "Pi AI",
    "domain": "pi.ai",
    "icon": "🥧",
    "pricing": "Free",
    "category": "Writing",
    "shortDescription": "Personal AI companion focused on emotional support and conversation.",
    "fullDescription": "Pi by Inflection AI is designed for personal, empathetic conversation rather than task completion. It remembers context across long conversations, asks follow-up questions, and is particularly effective for brainstorming, journalling, and thinking through complex decisions.",
    "bestFor": [
      "Thoughtful brainstorming conversations",
      "Journalling and self-reflection",
      "Emotional support and coaching",
      "Exploring ideas without judgment"
    ],
    "steps": [
      "Open pi.ai and review the privacy settings before sharing personal details.",
      "Talk naturally, Pi will ask questions and remember what you share.",
      "Use voice mode for a more personal, conversational experience."
    ],
    "url": "https://pi.ai",
    "tips": [
      "Talk to Pi conversationally — it's tuned for supportive back-and-forth, not one-shot commands.",
      "Use it to think out loud or de-stress; it's designed to be empathetic rather than task-focused.",
      "Try the voice mode for a more natural, calming conversation experience.",
      "Don't rely on it for factual research — Pi is built for companionship and reflection, not accuracy."
    ],
    "faqs": [
      {
        "q": "What is Pi AI?",
        "a": "A personal AI companion from Inflection designed for supportive, conversational chat — emotional support, reflection, and everyday conversation."
      },
      {
        "q": "What is Pi best for?",
        "a": "Casual, supportive conversation and thinking things through — it prioritizes empathy and tone over task-completion or research."
      }
    ]
  },
  {
    "name": "Meta AI",
    "domain": "meta.ai",
    "icon": "🔵",
    "pricing": "Free",
    "category": "Writing",
    "shortDescription": "Meta's AI assistant built into WhatsApp, Instagram, and Facebook.",
    "fullDescription": "Meta AI is a free AI assistant powered by Llama, available directly inside WhatsApp, Instagram, Facebook, and Messenger. It can answer questions, generate images, help draft messages, and assist with research — all within apps you already use daily.",
    "bestFor": [
      "Quick answers inside social apps",
      "WhatsApp and Messenger assistance",
      "Free AI image generation",
      "Casual research and writing help"
    ],
    "steps": [
      "Open WhatsApp, Instagram, or Facebook and tap the Meta AI icon.",
      "Type your question or request in the chat interface.",
      "For image generation, type 'imagine' followed by your description."
    ],
    "url": "https://meta.ai",
    "tips": [
      "Access it free inside WhatsApp, Instagram, and Messenger — no separate app or login needed.",
      "Use @Meta AI in group chats to answer questions or settle debates without leaving the conversation.",
      "Try image generation with '/imagine' style prompts directly in chat.",
      "For serious work, a dedicated assistant (ChatGPT, Claude) still outperforms — Meta AI shines for quick, in-app help."
    ],
    "faqs": [
      {
        "q": "What is Meta AI?",
        "a": "Meta's free AI assistant built into WhatsApp, Instagram, Messenger, and Facebook for answering questions, generating images, and chatting."
      },
      {
        "q": "What is Meta AI best for?",
        "a": "Quick answers, image generation, and help without leaving the Meta apps you already use — convenient rather than the most powerful option."
      }
    ]
  },
  {
    "name": "Flux",
    "domain": "blackforestlabs.ai",
    "icon": "🌊",
    "pricing": "Freemium",
    "category": "Images",
    "shortDescription": "State-of-the-art open-source image generation model by Black Forest Labs.",
    "fullDescription": "Flux by Black Forest Labs is one of the most capable open-source image generation models available. It produces photorealistic and artistic images with exceptional prompt adherence, and is available free via Replicate, fal.ai, and various web UIs.",
    "bestFor": [
      "Photorealistic image generation",
      "High prompt-adherence results",
      "Open-source flexibility",
      "API integration for developers"
    ],
    "steps": [
      "Try Flux free at fal.ai or replicate.com — no account needed for basic use.",
      "Write a detailed prompt describing your image, including style, lighting, and composition.",
      "Iterate by refining your prompt — Flux follows instructions very accurately."
    ],
    "url": "https://blackforestlabs.ai",
    "tips": [
      "Flux handles text-in-image and human anatomy (hands!) unusually well — lean into use cases where other models fail.",
      "Choose the right variant: Schnell for speed/free local use, Dev for quality with an open license, Pro via API for maximum fidelity.",
      "Run it locally through ComfyUI with an 8-12GB GPU using quantized versions if the full model doesn't fit."
    ],
    "faqs": [
      {
        "q": "Flux vs Midjourney?",
        "a": "Flux matches or beats Midjourney on realism, prompt-following, and especially text rendering — and you can run it locally. Midjourney still has the edge in curated artistic style and community workflow."
      }
    ]
  },
  {
    "name": "Nano Banana",
    "domain": "gemini.google.com",
    "icon": "🖼️",
    "pricing": "Freemium",
    "category": "Image Generation",
    "shortDescription": "Generate or edit images with Google’s Gemini image tools.",
    "fullDescription": "Use a reference image when composition matters. Check labels, reflections and shadows after each edit.",
    "bestFor": [
      "Scene variations",
      "Product backgrounds",
      "Illustration"
    ],
    "steps": [
      "Choose image creation in Gemini if available.",
      "Describe the scene and any features that must stay unchanged.",
      "Compare the result with the source before exporting."
    ],
    "url": "https://gemini.google.com"
  },
  {
    "name": "NightCafe",
    "domain": "nightcafe.studio",
    "icon": "🌙",
    "pricing": "Freemium",
    "category": "Images",
    "shortDescription": "AI art generator with multiple style algorithms.",
    "fullDescription": "NightCafe Studio offers multiple AI art algorithms including Stable Diffusion and other image models. It has a social community where creators share work and compete in daily challenges, making it one of the most active AI art communities online.",
    "bestFor": [
      "Experimenting with multiple AI models",
      "AI art community and sharing",
      "Daily creative challenges",
      "Beginner-friendly image generation"
    ],
    "steps": [
      "Sign in at nightcafe.studio.",
      "Choose an algorithm (Stable Diffusion is recommended for beginners) and enter your prompt.",
      "Share your creation to the community feed or save it to your collection."
    ],
    "url": "https://nightcafe.studio",
    "tips": [
      "Try one challenge twice with different lighting. Compare the results at the same scale.",
      "Use evolve on a favorite result to refine instead of burning credits on new seeds.",
      "Try multiple base models on the same prompt; NightCafe's model variety is its edge.",
      "Bulk-download your gallery before switching accounts; creations are account-bound."
    ],
    "faqs": [
      {
        "q": "What is NightCafe best for?",
        "a": "Hobbyist AI art with a strong community: challenges, multiple models, and easy style presets."
      }
    ]
  },
  {
    "name": "Artbreeder",
    "domain": "artbreeder.com",
    "icon": "🌿",
    "pricing": "Freemium",
    "category": "Images",
    "shortDescription": "Blend and explore AI-generated artwork collaboratively.",
    "fullDescription": "Artbreeder uses generative models to let you blend, evolve, and remix images in ways that go beyond text prompting. Drag sliders to adjust age, hair, style, and mood on portraits, or blend two images together to create something entirely new.",
    "bestFor": [
      "Portrait and character creation",
      "Image blending and remixing",
      "Creative exploration without prompts",
      "Fantasy and sci-fi character design"
    ],
    "steps": [
      "Open Artbreeder and check the credits required for the mode you want.",
      "Choose a category (Portraits, Landscapes, etc.) and start with an existing image.",
      "Use the gene sliders or blend with another image to evolve the result."
    ],
    "url": "https://artbreeder.com",
    "tips": [
      "Start from an existing public image and breed variations rather than prompting from zero — that's the core workflow.",
      "Use the gene sliders (age, style, color) for controlled edits no prompt can match.",
      "Save lineage: children inherit from parents, so keep strong ancestors for future mixes.",
      "Use Collager for composition control, then refine with breeding."
    ],
    "faqs": [
      {
        "q": "What is Artbreeder?",
        "a": "A collaborative AI art platform where you create by mixing and evolving images with sliders and 'genes' instead of pure prompting."
      },
      {
        "q": "What is Artbreeder best for?",
        "a": "Character faces, portrait evolution, and exploratory art where you refine by breeding rather than describing."
      }
    ]
  },
  {
    "name": "Devin Desktop",
    "domain": "devin.ai",
    "icon": "🏄",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Work with coding agents in the editor previously known as Windsurf.",
    "fullDescription": "Keep each change small enough to review. Use a branch to isolate edits and inspect the diff before merging.",
    "bestFor": [
      "Refactoring",
      "Test coverage",
      "Code navigation"
    ],
    "steps": [
      "Open the project in Devin Desktop.",
      "Ask the agent to identify where a feature is implemented and propose one small edit.",
      "Run the relevant tests and inspect each changed file."
    ],
    "url": "https://devin.ai"
  },
  {
    "name": "Bolt.new",
    "domain": "bolt.new",
    "icon": "⚡",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Build and preview web apps from a written brief in the browser.",
    "fullDescription": "Bolt.new by StackBlitz lets you generate, run, edit, and deploy full-stack web applications entirely in the browser — no local setup required. Describe the app you want and Bolt scaffolds the code, installs dependencies, and runs it live.",
    "bestFor": [
      "Full-stack app prototyping",
      "No-setup browser development",
      "Rapid MVP creation",
      "Non-developers building web apps"
    ],
    "steps": [
      "Go to bolt.new — no account needed to start.",
      "Describe the app you want to build in plain English.",
      "Bolt generates and runs the code live; iterate by chatting with it."
    ],
    "url": "https://bolt.new",
    "tips": [
      "Describe the whole app in your first prompt (pages, data, style) — Bolt scaffolds everything at once, and big first prompts beat incremental ones.",
      "When something breaks, paste the error straight into chat — Bolt reads its own stack traces and self-fixes.",
      "Connect Netlify/GitHub early: iterate inside Bolt, but keep deploys and version history outside it."
    ],
    "faqs": [
      {
        "q": "What can Bolt.new actually build?",
        "a": "Full-stack JavaScript apps (React/Next/Vue + Node) that run in an in-browser WebContainer — including npm packages, databases via integrations, and one-click deploys. It's genuinely production-capable for small-to-medium apps."
      },
      {
        "q": "Bolt vs V0 vs Cursor?",
        "a": "V0 generates polished UI components; Bolt builds and runs complete apps in the browser; Cursor is a full IDE for serious ongoing development. Prototype in Bolt/V0, graduate to Cursor when the codebase matters."
      }
    ]
  },
  {
    "name": "V0 by Vercel",
    "domain": "v0.dev",
    "icon": "🎨",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Generate UI components from text descriptions.",
    "fullDescription": "V0 by Vercel generates React and Tailwind CSS UI components from plain-text descriptions. Describe a component — a dashboard, a login form, a pricing table — and V0 outputs production-ready code that you can copy directly into your Next.js project.",
    "bestFor": [
      "React UI component generation",
      "Tailwind CSS layouts",
      "Next.js project scaffolding",
      "Frontend prototyping"
    ],
    "steps": [
      "Visit v0.dev and describe the UI component you need.",
      "V0 generates multiple variants — pick the one closest to your vision.",
      "Copy the code into your project or click 'Open in StackBlitz' to edit live."
    ],
    "url": "https://v0.dev",
    "tips": [
      "Iterate with follow-ups ('make it dark mode', 'add hover states') — v0 refines the same component conversationally.",
      "Everything is shadcn/ui + Tailwind under the hood — if your project already uses them, output drops in cleanly."
    ],
    "faqs": [
      {
        "q": "Can v0 build full apps or just UI?",
        "a": "It has grown from UI components into generating full Next.js apps with logic and API routes, but its superpower remains beautiful, production-grade React/Tailwind UI faster than hand-coding."
      },
      {
        "q": "Does v0 code work outside Vercel?",
        "a": "Yes — it's standard React/Next.js with shadcn/ui and Tailwind. Copy the code into any React project; nothing locks you to Vercel hosting."
      }
    ]
  },
  {
    "name": "Devin",
    "domain": "cognition.ai",
    "icon": "🤖",
    "pricing": "Paid",
    "category": "Coding",
    "shortDescription": "The first AI software engineer that completes coding tasks end-to-end.",
    "fullDescription": "Devin by Cognition is an autonomous AI software engineer that can plan and execute complex engineering tasks end-to-end — writing code, running tests, fixing bugs, and deploying services — using its own shell, browser, and code editor.",
    "bestFor": [
      "End-to-end feature implementation",
      "Autonomous bug fixing",
      "Long-horizon engineering tasks",
      "Delegating repetitive dev work"
    ],
    "steps": [
      "Request access at cognition.ai and set up your workspace.",
      "Assign Devin a task in natural language — it plans its own approach.",
      "Monitor progress in the dashboard and review changes before merging."
    ],
    "url": "https://cognition.ai",
    "tips": [
      "Give it a well-scoped ticket, not a vague goal — Devin plans and executes better against clear acceptance criteria.",
      "Review its plan before it starts coding; catching a wrong approach early saves far more time than fixing code after.",
      "Use it for self-contained tasks (bug fixes, small features, test writing) rather than sprawling architecture changes.",
      "Treat its PRs like a junior engineer's — review thoroughly before merging, especially edge cases."
    ],
    "faqs": [
      {
        "q": "What is Devin?",
        "a": "An autonomous AI software engineer that plans, writes, tests, and debugs code with minimal supervision, aimed at handling full tickets rather than just suggestions."
      },
      {
        "q": "Is Devin ready to replace developers?",
        "a": "No — it's best used for well-defined, self-contained tasks under human review, not as an unsupervised replacement for a dev team."
      }
    ]
  },
  {
    "name": "Aider",
    "domain": "aider.chat",
    "icon": "💻",
    "pricing": "Free",
    "category": "Coding",
    "shortDescription": "AI pair programming in your terminal with git integration.",
    "fullDescription": "Aider edits files in a Git repository using a model you configure. Check the selected provider and inspect the diff before accepting changes.",
    "bestFor": [
      "Terminal-first developers",
      "Open-source AI coding",
      "Git-integrated AI edits",
      "Using your own API keys"
    ],
    "steps": [
      "Install with pip: pip install aider-chat.",
      "Run aider in your project directory with your preferred model.",
      "Describe changes in plain English — Aider edits files and commits automatically."
    ],
    "url": "https://aider.chat",
    "tips": [
      "Run it inside your actual git repo — Aider commits its own changes, so work in a branch you can easily diff and revert.",
      "Add files to context explicitly (/add) rather than letting it guess; precise context gives much better edits.",
      "Use /diff and /undo liberally — reviewing every change before moving on keeps quality high."
    ],
    "faqs": [
      {
        "q": "What is Aider?",
        "a": "An open-source AI pair-programmer that runs in your terminal, editing your local codebase and committing changes via git as you chat."
      },
      {
        "q": "How is Aider different from Copilot?",
        "a": "Aider works at the whole-repo/terminal level with git integration, while Copilot is primarily inline autocomplete inside your editor."
      }
    ]
  },
  {
    "name": "Mistral AI",
    "domain": "mistral.ai",
    "icon": "🌬️",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Open-source large language models for developers and enterprises.",
    "fullDescription": "Mistral AI produces some of the best open-source language models for coding — Mistral Large and Codestral are particularly strong at code generation, completion, and debugging. Access via Le Chat (their consumer interface) or the Mistral API.",
    "bestFor": [
      "Fast, efficient code generation",
      "Open-weight model deployment",
      "API integration for developers",
      "European-hosted AI alternative"
    ],
    "steps": [
      "Try Le Chat free at chat.mistral.ai.",
      "For coding, select Mistral Large or Codestral models.",
      "For API access, sign up at console.mistral.ai and use the REST API or SDK."
    ],
    "url": "https://mistral.ai",
    "tips": [
      "Le Chat (Mistral's chat product) is fast and capable for everyday tasks — good default before reaching for a bigger model.",
      "Use Mistral's open models directly via API if you want to self-host or fine-tune without vendor lock-in.",
      "It's strong at multilingual tasks, especially European languages — good pick for non-English content work.",
      "Codestral (their code model) is worth trying specifically for coding tasks over the general chat model."
    ],
    "faqs": [
      {
        "q": "What makes Mistral different?",
        "a": "It offers genuinely open-weight models alongside its hosted chat product, appealing to developers who want control and lower cost."
      }
    ]
  },
  {
    "name": "Google Flow",
    "domain": "flow.google.com",
    "icon": "🎬",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Plan short video shots, generate clips and revise the motion between frames.",
    "fullDescription": "Choose one subject and a single action. A locked camera makes unwanted changes easier to spot.",
    "bestFor": [
      "Write a shot list",
      "Test a camera move",
      "Review continuity"
    ],
    "steps": [
      "Open Flow and check which video options are available in your account.",
      "Describe the opening frame, the action and where the shot ends.",
      "Watch the clip twice, once for subject motion and once for unwanted camera movement."
    ],
    "url": "https://flow.google.com"
  },
  {
    "name": "Kling AI",
    "domain": "klingai.com",
    "icon": "🎥",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Generate video from a written scene description or a starting image.",
    "fullDescription": "Start from a clear reference frame and describe one movement. Check hands, text and the final frame before extending the clip.",
    "bestFor": [
      "Realistic AI video generation",
      "Image-to-video animation",
      "Long AI video clips",
      "Realistic human motion"
    ],
    "steps": [
      "Create an account at klingai.com.",
      "Choose Text to Video or Image to Video and enter your prompt.",
      "Select duration and quality settings, then generate and download."
    ],
    "url": "https://klingai.com",
    "tips": [
      "Write prompts with explicit camera motion ('slow pan', 'zoom in') — Kling responds strongly to camera-language cues.",
      "Use image-to-video mode with a strong reference photo for the most consistent, controllable results.",
      "Keep single, clear subject actions per clip; multiple simultaneous movements tend to blur or distort.",
      "Generate a few short takes before committing credits to longer, more expensive renders."
    ],
    "faqs": [
      {
        "q": "What is Kling AI best for?",
        "a": "Realistic motion and physics in generated video clips — a strong pick when movement quality matters more than stylization."
      }
    ]
  },
  {
    "name": "Opus Clip",
    "domain": "opus.pro",
    "icon": "✂️",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "AI that turns long videos into viral short clips automatically.",
    "fullDescription": "Opus Clip uses AI to identify the most engaging moments in long-form videos — podcasts, webinars, interviews — and automatically cuts, reframes for vertical, adds captions, and scores each clip for virality potential.",
    "bestFor": [
      "Podcast and webinar clipping",
      "YouTube to TikTok/Reels conversion",
      "Automated caption generation",
      "Content repurposing at scale"
    ],
    "steps": [
      "Paste any YouTube or upload a video at opus.pro.",
      "AI automatically extracts the best clips with captions and virality scores.",
      "Download clips or schedule them to post across social platforms."
    ],
    "url": "https://opus.pro",
    "tips": [
      "Feed it podcasts or webinars 20+ minutes long — the AI's virality scoring needs enough material to find genuine hooks.",
      "Always review the auto-selected hooks: reorder the first 3 seconds manually if needed — the hook decides everything in short-form.",
      "Use brand templates (fonts, colors, caption style) so every clip is on-brand without per-clip styling."
    ],
    "faqs": [
      {
        "q": "Does the virality score actually work?",
        "a": "It's a useful prioritization signal trained on engagement patterns, not a guarantee — treat high-scoring clips as candidates to review first, and still apply your own judgment on hooks."
      },
      {
        "q": "Opus Clip vs manually editing shorts?",
        "a": "Opus gets you 10 publishable clips from an hour-long video in minutes — roughly the output of a day of manual clipping. Top creators still hand-polish the best 2-3 clips afterward."
      }
    ]
  },
  {
    "name": "Pictory",
    "domain": "pictory.ai",
    "icon": "🎞️",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Turn blog posts and scripts into engaging videos automatically.",
    "fullDescription": "Pictory converts long-form text — blog posts, scripts, or articles — into short, branded videos by matching content to stock footage, adding captions, and syncing a voiceover. Ideal for content marketers who want to repurpose written content into video.",
    "bestFor": [
      "Blog-to-video conversion",
      "Branded marketing videos",
      "Auto-captioned social videos",
      "Content repurposing"
    ],
    "steps": [
      "Sign up at pictory.ai and paste your script or blog URL.",
      "AI matches scenes to stock video clips automatically.",
      "Edit captions, swap clips, add your logo and voice, then export."
    ],
    "url": "https://pictory.ai",
    "tips": [
      "Its sweet spot is blog-to-video: paste a post URL and get a narrated summary video with stock footage — perfect for repurposing content.",
      "Swap the auto-chosen stock clips for the 20% that feel off rather than regenerating everything — editing beats re-rolling.",
      "Use your own voiceover recording where it matters; AI voices are fine for volume content but human narration converts better on landing pages."
    ],
    "faqs": [
      {
        "q": "Pictory vs InVideo?",
        "a": "Pictory is best at turning EXISTING content (blogs, webinars, Zoom recordings) into short videos; InVideo is stronger at generating videos from scratch via prompts. Match the tool to your starting material."
      },
      {
        "q": "Can Pictory auto-caption and clip long videos?",
        "a": "Yes — upload a webinar or podcast recording and it transcribes, lets you edit video by deleting text, and extracts highlight clips with burned-in captions."
      }
    ]
  },
  {
    "name": "Pika",
    "domain": "pika.art",
    "icon": "⚡",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "AI video generation from text and images for creative short-form content.",
    "fullDescription": "Pika is an AI video tool that generates and edits video from text prompts, images, or existing footage. Its unique modify-region feature lets you change specific parts of a video while keeping the rest intact, and it excels at stylised, creative video content.",
    "bestFor": [
      "Creative AI video generation",
      "Modifying specific video regions",
      "Image-to-video animation",
      "Stylised video content"
    ],
    "steps": [
      "Open pika.art and check which generation options your account includes.",
      "Choose text-to-video, image-to-video, or modify an existing clip.",
      "Enter your prompt and select style, aspect ratio, and motion intensity."
    ],
    "url": "https://pika.art",
    "tips": [
      "Feed it a still image plus a motion prompt instead of text alone — image-to-video gives you composition control text can't match.",
      "Keep motion simple and physical: 'slow push-in', 'hair blowing in wind', 'steam rising' — complex action sequences fall apart in any AI video tool.",
      "Use negative prompts to kill morphing: 'no warping, no distortion, consistent face' noticeably stabilizes character shots.",
      "Generate 3-second clips and chain them in an editor rather than forcing long single generations — quality degrades with duration.",
      "Modify region (Pika's inpainting) lets you animate just one element — moving clouds behind a static product shot looks intentional and clean."
    ],
    "faqs": [
      {
        "q": "Pika vs Runway?",
        "a": "Runway is the fuller filmmaking suite (motion brush, camera controls, editing tools); Pika is simpler and often friendlier for stylized/anime motion. Many creators prototype in Pika and finish hero shots in Runway."
      }
    ]
  },
  {
    "name": "Luma AI",
    "domain": "lumalabs.ai",
    "icon": "💫",
    "pricing": "Freemium",
    "category": "Video",
    "shortDescription": "Photorealistic AI video and 3D generation from text or images.",
    "fullDescription": "Use Luma’s Dream Machine to test short video shots from text or a reference image. Keep the camera still during the first test so you can judge the subject’s movement.",
    "bestFor": [
      "Cinematic text-to-video generation",
      "3D scene capture",
      "Smooth, realistic video motion",
      "Creative short video content"
    ],
    "steps": [
      "Access Dream Machine free at lumalabs.ai/dream-machine.",
      "Write a cinematic prompt describing the scene and camera movement.",
      "Generate and download your clip — upgrade for longer clips and priority queue."
    ],
    "url": "https://lumalabs.ai",
    "tips": [
      "Dream Machine's image-to-video is its strongest mode — start from a great still and describe the motion you want.",
      "Use the 'extend' feature to chain 5-second clips into longer sequences while keeping the scene consistent.",
      "For 3D capture (the original Luma app), circle your subject slowly with plenty of overlap — NeRF quality lives or dies on coverage."
    ],
    "faqs": [
      {
        "q": "Can Luma still do 3D scans?",
        "a": "Yes — the Luma iOS app captures photorealistic 3D scenes (NeRF/Gaussian splats) from phone video, separate from the Dream Machine video generator."
      }
    ]
  },
  {
    "name": "AIVA",
    "domain": "aiva.ai",
    "icon": "🎼",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "AI composer for emotional soundtracks and background music.",
    "fullDescription": "AIVA is an AI music composition tool trained on classical and cinematic scores. It generates original orchestral, cinematic, and ambient tracks with full stems, making it ideal for game developers, filmmakers, and content creators needing custom background music.",
    "bestFor": [
      "Cinematic and orchestral music",
      "Game and film soundtracks",
      "Royalty-free background music",
      "Music with downloadable stems"
    ],
    "steps": [
      "Sign up for free at aiva.ai.",
      "Choose a style preset (Cinematic, Ambient, Electronic, etc.) and set duration.",
      "Check the export options, including separate instrument tracks, before choosing a plan."
    ],
    "url": "https://aiva.ai",
    "tips": [
      "Pick a preset style (cinematic, fantasy, corporate) close to your target — it's easier to tweak than to build from a blank template.",
      "Use the Influence feature to steer generations toward reference tracks you like.",
      "Export MIDI if you want to edit the composition further in a DAW rather than using the raw audio."
    ],
    "faqs": [
      {
        "q": "What is AIVA best for?",
        "a": "Original orchestral and cinematic music composition — film, game, and trailer scoring in particular."
      }
    ]
  },
  {
    "name": "Beatoven.ai",
    "domain": "beatoven.ai",
    "icon": "🥁",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "AI music generation for video and podcast creators.",
    "fullDescription": "Beatoven.ai generates unique, royalty-free background music tracks matched to a specific mood, genre, and duration. You can split a track into sections and assign different moods to each part — perfect for YouTube videos, podcasts, and ads.",
    "bestFor": [
      "YouTube and podcast background music",
      "Mood-specific music generation",
      "Section-by-section mood control",
      "Royalty-free licensing"
    ],
    "steps": [
      "Sign in at beatoven.ai.",
      "Set your track duration and choose a genre and mood.",
      "Optionally split the track into sections and assign different moods to each."
    ],
    "url": "https://beatoven.ai",
    "tips": [
      "Describe the emotional arc of your scene, not just a genre — Beatoven is built to score mood changes across a timeline.",
      "Match music length to your video's exact runtime using the timeline editor rather than trimming afterward.",
      "Use the mood tags (happy, sad, tense) to steer generation more reliably than free-text alone.",
      "Preview multiple variations before committing — regenerating is fast and often improves fit."
    ],
    "faqs": [
      {
        "q": "What is Beatoven.ai best for?",
        "a": "Royalty-free background music generated to match the mood and length of videos, podcasts, and games."
      }
    ]
  },
  {
    "name": "Musicfy",
    "domain": "musicfy.lol",
    "icon": "🎤",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "Create AI covers with any voice and convert your voice.",
    "fullDescription": "Musicfy lets you create AI song covers using the voices of famous artists or your own cloned voice. Convert any song into a different AI voice in seconds — useful for music production, content creation, and vocal experimentation.",
    "bestFor": [
      "AI song covers and remixes",
      "Voice cloning for music",
      "Vocal style transfer",
      "Music content creation"
    ],
    "steps": [
      "Go to musicfy.lol and sign in for free.",
      "Upload or paste the song you want to convert.",
      "Select an AI voice style and generate your cover."
    ],
    "url": "https://musicfy.lol",
    "tips": [
      "Use AI voice covers responsibly — only use voice models you have rights to or that are explicitly provided for that purpose.",
      "Isolate vocals/stems first if you want to remix or apply a voice model cleanly.",
      "Combine Musicfy's voice tools with your own instrumental for the most natural-sounding results.",
      "Preview short clips before generating full-length tracks to save credits."
    ],
    "faqs": [
      {
        "q": "What is Musicfy best for?",
        "a": "AI voice covers, vocal isolation, and voice-based music creation tools."
      },
      {
        "q": "Is it legal to use AI voice covers?",
        "a": "Only for voices you have permission to use or that are officially licensed — always check rights before publishing voice-clone content."
      }
    ]
  },
  {
    "name": "Stable Audio",
    "domain": "stability.ai",
    "icon": "🔊",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "Stability AI's high-quality audio generation tool.",
    "fullDescription": "Stable Audio by Stability AI generates high-quality stereo music and sound effects from text prompts. It supports up to 3-minute track generation with precise control over genre, instruments, BPM, and mood, outputting full 44.1kHz stereo audio.",
    "bestFor": [
      "High-quality music generation",
      "Sound effect creation",
      "Genre and instrument control",
      "Long-form audio generation"
    ],
    "steps": [
      "Sign up at stability.ai/stable-audio.",
      "Write a detailed prompt including genre, instruments, BPM, and mood.",
      "Generate and download — iterate by adjusting the prompt."
    ],
    "url": "https://stability.ai/stable-audio",
    "tips": [
      "Describe instrumentation and tempo explicitly ('120bpm, driving bassline, analog synths') for more predictable results.",
      "Use it for royalty-free background tracks and sound design rather than expecting full mixed songs with vocals.",
      "Generate multiple short variations and splice the best sections together in an editor."
    ],
    "faqs": [
      {
        "q": "What is Stable Audio best for?",
        "a": "Royalty-free instrumental music and sound design, built on Stability AI's audio diffusion models."
      },
      {
        "q": "Does Stable Audio generate vocals?",
        "a": "It's primarily instrumental-focused; vocal generation is limited compared to tools like Suno or Udio."
      }
    ]
  },
  {
    "name": "Grok",
    "domain": "grok.com",
    "icon": "🤖",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "xAI's conversational AI with real-time X/Twitter data access.",
    "fullDescription": "Grok by xAI is an AI assistant with a distinct personality and real-time access to posts on X (formerly Twitter). It is particularly useful for researching current events, trending topics, and social discourse that other AI tools lack access to.",
    "bestFor": [
      "Real-time news and trending topics",
      "X/Twitter data research",
      "Current events analysis",
      "Social sentiment research"
    ],
    "steps": [
      "Access Grok at grok.com or via the X app on Premium+ plan.",
      "Ask about current events — Grok can search X in real time.",
      "Use DeepSearch mode for more thorough web and X research."
    ],
    "url": "https://grok.com",
    "tips": [
      "Use Grok for anything happening RIGHT NOW — its native X/Twitter firehose access makes it the best chatbot for breaking news and live sentiment.",
      "Think Mode (reasoning) is worth toggling for math and analysis; regular mode is tuned for speed and personality.",
      "Ask it to search X for specific accounts or topics and summarize the discourse — a unique capability no other major chatbot has."
    ],
    "faqs": [
      {
        "q": "What makes Grok different from ChatGPT?",
        "a": "Real-time X data access, fewer refusals on edgy topics, and an irreverent tone. ChatGPT counters with a larger feature ecosystem (voice, custom GPTs, files) and steadier polish."
      },
      {
        "q": "Is Grok good for coding?",
        "a": "Recent Grok models benchmark competitively with frontier models on coding, and Think Mode helps on hard problems. For deep IDE integration though, tools like Copilot or Cursor fit the workflow better."
      }
    ]
  },
  {
    "name": "Gemini",
    "domain": "gemini.google.com",
    "icon": "✨",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "Work with text, images and documents in Google’s AI assistant.",
    "fullDescription": "Compare a screenshot with a short written brief. Ask Gemini to identify inconsistencies, citing the visible label or passage behind each finding.",
    "bestFor": [
      "Research with Google Search grounding",
      "Google Workspace integration",
      "Long document analysis",
      "Multimodal queries (text, images, video)"
    ],
    "steps": [
      "Open Gemini and add material you are allowed to share.",
      "Ask which details differ between the screenshot and the brief.",
      "Check the differences against the source before acting."
    ],
    "url": "https://gemini.google.com",
    "tips": [
      "It's strongest inside Google's world — ask it to work with your Gmail, Docs, and Drive content if you live in Google Workspace.",
      "Use it for tasks that need fresh information — its Google Search grounding is built-in and current.",
      "The huge context window handles very long PDFs and videos — upload entire documents rather than excerpts."
    ]
  },
  {
    "name": "You.com",
    "domain": "you.com",
    "icon": "🔎",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "AI search with cited answers and multiple AI model access.",
    "fullDescription": "You.com is an AI search engine that provides cited answers sourced from the web. Its Research mode conducts multi-step research, synthesises multiple sources, and produces detailed reports — useful for competitive research, due diligence, and topic deep-dives.",
    "bestFor": [
      "Cited research with web sources",
      "Competitive and market research",
      "Multi-step research reports",
      "Ad-free AI search"
    ],
    "steps": [
      "Go to you.com — no account needed for basic use.",
      "Type your research question and select Research mode for deep multi-source analysis.",
      "Review the cited answer and click through to primary sources."
    ],
    "url": "https://you.com",
    "tips": [
      "Use it like a search engine that also drafts and reasons — ask direct questions rather than open-ended chat.",
      "Switch between its various modes (research, code, create) depending on the task rather than staying in default chat.",
      "It cites sources like Perplexity — click through on anything you plan to rely on.",
      "Good multi-model access lets you compare answers from different underlying models on the same question."
    ],
    "faqs": [
      {
        "q": "What is You.com best for?",
        "a": "AI-powered search with cited answers plus built-in tools for coding, writing, and research in one interface."
      },
      {
        "q": "How does it compare to Perplexity?",
        "a": "Both offer cited AI search; You.com adds more built-in productivity modes, while Perplexity is more focused purely on research quality."
      }
    ]
  },
  {
    "name": "Typeset (SciSpace)",
    "domain": "typeset.io",
    "icon": "🔬",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "AI research assistant for reading and understanding papers.",
    "fullDescription": "SciSpace (formerly Typeset) is an AI research platform that lets you upload or search for academic papers and get plain-English explanations of complex sections. Its Copilot feature answers follow-up questions about specific tables, figures, and methods.",
    "bestFor": [
      "Understanding academic papers",
      "Scientific literature review",
      "Research paper Q&A",
      "Finding and summarising studies"
    ],
    "steps": [
      "Go to typeset.io and upload a PDF or search for a paper by title.",
      "Use the AI Copilot to highlight confusing sections and ask questions.",
      "Export your notes and summaries to your reference manager."
    ],
    "url": "https://typeset.io",
    "tips": [
      "Upload a paper and ask direct questions about it rather than reading cover to cover — that's its core value.",
      "Use the explain-in-simple-terms feature on dense methodology or math sections specifically.",
      "Search across papers for a topic before diving into any single one, to map the landscape first.",
      "Cross-check key extracted claims against the original text before citing them in your own work."
    ],
    "faqs": [
      {
        "q": "What is SciSpace best for?",
        "a": "Reading and understanding academic papers faster via AI Q&A, simplified explanations, and literature search."
      },
      {
        "q": "Does SciSpace replace reading the paper?",
        "a": "No — it's a comprehension aid; verify important claims against the original source, especially for citations."
      }
    ]
  },
  {
    "name": "Perplexity",
    "domain": "perplexity.ai",
    "icon": "🔍",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "AI answer engine that searches the web in real time with cited sources.",
    "fullDescription": "Perplexity AI is a conversational search engine that provides direct, sourced answers instead of a list of links. It conducts real-time web research for every query, cites every claim, and supports follow-up questions — making it the fastest way to research any topic.",
    "bestFor": [
      "Fast research with citations",
      "Current events and news",
      "Quick fact-checking",
      "Replacing traditional Google searches"
    ],
    "steps": [
      "Open Perplexity and enter a question with a defined date range.",
      "Type your research question in natural language.",
      "Review the cited answer and click sources to verify. Use Pro Search for deeper research."
    ],
    "url": "https://perplexity.ai",
    "tips": [
      "Treat it as a research engine, not a chatbot — its answers cite sources inline, and checking those citations is the whole point.",
      "Use Focus modes (Academic, Reddit, YouTube) to constrain where it searches for noticeably better results.",
      "Follow-up questions keep full context — drill down like an interview instead of starting new searches."
    ],
    "faqs": [
      {
        "q": "How is Perplexity different from Google?",
        "a": "Instead of a list of links, you get a direct, synthesized answer with citations to its sources. It's faster for research questions; traditional search is still better for navigation and transactions."
      },
      {
        "q": "Can I trust Perplexity's answers?",
        "a": "More than an uncited chatbot, less than a primary source. Its citations make verification easy — click through on anything that matters before repeating it."
      }
    ]
  },
  {
    "name": "Merlin",
    "domain": "getmerlin.in",
    "icon": "🧙",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "ChatGPT-powered browser extension for any website.",
    "fullDescription": "Merlin brings writing and summarization tools to the browser. Review extension permissions before using it on a page with private information.",
    "bestFor": [
      "Summarising web pages instantly",
      "YouTube video summaries",
      "In-browser AI research",
      "Writing assistance in Gmail and LinkedIn"
    ],
    "steps": [
      "Install Merlin from getmerlin.in or your browser's extension store.",
      "Visit any webpage and click the Merlin icon to summarise.",
      "Use the chat panel to ask questions about the current page."
    ],
    "url": "https://getmerlin.in",
    "tips": [
      "Install the browser extension so it works across any site — Gmail, LinkedIn, Google Docs — not just a standalone chat.",
      "Use it to summarize long pages or YouTube videos before deciding whether to read/watch in full.",
      "Use its PDF chat feature to ask questions directly against a document instead of reading it end to end."
    ],
    "faqs": [
      {
        "q": "What is Merlin best for?",
        "a": "Bringing AI chat, summarization, and multiple models into every website you visit via a browser extension."
      }
    ]
  },
  {
    "name": "Kagi",
    "domain": "kagi.com",
    "icon": "🔏",
    "pricing": "Paid",
    "category": "Productivity",
    "shortDescription": "Premium AI-enhanced search engine with no ads.",
    "fullDescription": "Kagi is a paid, ad-free search engine with powerful AI features including universal summaries for any URL, a research assistant, and personalised results that you control. Its FastGPT answers questions instantly with citations, and it never sells your data.",
    "bestFor": [
      "Ad-free, private search",
      "Universal web page summaries",
      "Unbiased search results",
      "Power users who value privacy"
    ],
    "steps": [
      "Review the plans at kagi.com and sign in.",
      "Use FastGPT for instant AI answers at the top of results.",
      "Install the browser extension and use the Universal Summariser on any URL."
    ],
    "url": "https://kagi.com",
    "tips": [
      "Use it as your default search engine for genuinely ad-free, fast results — that's the core value, not a chatbot replacement.",
      "Try Kagi's AI summarizer on long pages or videos before reading/watching in full.",
      "Customize result rankings (boost or block sites) to tune your search over time — a feature ad-funded engines don't offer.",
      "Use FastGPT within Kagi for quick factual answers without leaving search."
    ],
    "faqs": [
      {
        "q": "Why pay for search?",
        "a": "Kagi argues ad-free, non-tracking search gives more relevant, unbiased results, and lets you customize rankings — a trade some users find worth paying for."
      },
      {
        "q": "What is Kagi best for?",
        "a": "Privacy-conscious users who want cleaner, customizable search results and built-in AI summarization without ads."
      }
    ]
  },
  {
    "name": "Zapier AI",
    "domain": "zapier.com",
    "icon": "⚡",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "AI automation that connects 6000+ apps with natural language.",
    "fullDescription": "Zapier's AI features let you build automations by describing what you want in plain English. The AI Zap builder creates multi-step workflows automatically, and Zapier's AI Actions let you trigger Zapier from ChatGPT and other AI tools.",
    "bestFor": [
      "Natural language automation setup",
      "Cross-app workflow automation",
      "AI-triggered automations",
      "No-code productivity workflows"
    ],
    "steps": [
      "Sign up at zapier.com and click 'Try AI Zap builder'.",
      "Describe the automation you want in plain English.",
      "Review the generated Zap, connect your apps, and turn it on."
    ],
    "url": "https://zapier.com/ai",
    "tips": [
      "Describe the automation in plain English in the AI builder ('When a Stripe payment succeeds, add the customer to a Google Sheet and send a Slack message') — it drafts the whole Zap.",
      "Use AI steps inside Zaps (summarize, extract, classify) to process text between apps — that's where AI turns Zapier from plumbing into a worker.",
      "Build Zapier Agents for open-ended tasks, but give them narrow tools and test in preview repeatedly — agents are powerful and occasionally overeager."
    ],
    "faqs": [
      {
        "q": "What's the difference between Zapier AI and Make or n8n?",
        "a": "Zapier has the most app integrations (7,000+) and easiest AI builder; Make is cheaper with visual complex flows; n8n is open-source/self-hosted for developers. Non-technical teams default to Zapier."
      },
      {
        "q": "Can Zapier AI replace hiring a VA?",
        "a": "For structured, repetitive digital tasks (data entry, notifications, CRM updates, email triage) — largely yes. For judgment calls and unstructured work, you still need a human; use AI steps to shrink that pile."
      }
    ]
  },
  {
    "name": "Make (Integromat)",
    "domain": "make.com",
    "icon": "🔧",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "Visual AI workflow automation platform.",
    "fullDescription": "Make (formerly Integromat) is a visual automation platform that handles complex, multi-step workflows with advanced logic, data transformations, and error handling. Its drag-and-drop canvas shows data flowing between apps in real time.",
    "bestFor": [
      "Complex multi-step automations",
      "Data transformation workflows",
      "Advanced conditional logic",
      "Zapier alternative with more control"
    ],
    "steps": [
      "Sign up free at make.com.",
      "Click 'Create a new scenario' and add your first app module.",
      "Build your workflow visually by connecting modules with conditions and data mappers."
    ],
    "url": "https://make.com",
    "tips": [
      "Build flows visually as a flowchart — Make's branching logic handles complex conditional workflows better than simpler linear tools.",
      "Use its built-in AI modules (OpenAI, Claude) as steps inside larger automations, not just standalone chat.",
      "Test each module individually before running the full scenario live, to catch errors cheaply.",
      "Use error handlers on critical scenarios so failures alert you instead of silently breaking."
    ],
    "faqs": [
      {
        "q": "How is Make different from Zapier?",
        "a": "Make offers more visual, flowchart-style automation with stronger branching logic, often at a lower cost for complex workflows."
      },
      {
        "q": "What is Make best for?",
        "a": "Building complex, multi-branch automations between apps, including AI steps, with more visual control than simpler tools."
      }
    ]
  },
  {
    "name": "Klaviyo AI",
    "domain": "klaviyo.com",
    "icon": "📧",
    "pricing": "Freemium",
    "category": "Marketing",
    "shortDescription": "AI-powered email and SMS marketing for e-commerce.",
    "fullDescription": "Klaviyo is the leading email and SMS marketing platform for e-commerce, now with AI features for subject line generation, send time optimisation, predictive customer lifetime value, and automated product recommendations.",
    "bestFor": [
      "E-commerce email marketing",
      "AI-powered segmentation",
      "SMS and email automation",
      "Shopify and WooCommerce integration"
    ],
    "steps": [
      "Connect your store at klaviyo.com — free up to 250 contacts.",
      "Set up AI-recommended flows: abandoned cart, welcome series, post-purchase.",
      "Use AI subject line suggestions when drafting campaigns."
    ],
    "url": "https://klaviyo.com",
    "tips": [
      "Feed it your store's product and customer data — its AI segmentation and copy suggestions are only as good as the data behind them.",
      "Use AI-generated subject lines as a starting point for A/B tests, not a final answer.",
      "Let predictive analytics (like churn risk) drive your segments rather than manual guesswork.",
      "Combine AI copy suggestions with your brand voice guide before sending at scale."
    ],
    "faqs": [
      {
        "q": "What is Klaviyo AI best for?",
        "a": "E-commerce email and SMS marketing — AI-assisted segmentation, send-time optimization, and copy generation."
      },
      {
        "q": "Is Klaviyo good for small stores?",
        "a": "Yes — its free and entry tiers make it accessible, with AI features that scale up as your list grows."
      }
    ]
  },
  {
    "name": "Predis.ai",
    "domain": "predis.ai",
    "icon": "📱",
    "pricing": "Freemium",
    "category": "Marketing",
    "shortDescription": "AI social media post generator with visuals.",
    "fullDescription": "Predis.ai generates complete social media posts — copy, hashtags, and branded visuals — from a single text prompt. It supports all major platforms and lets you maintain brand colours, fonts, and logo across all generated content.",
    "bestFor": [
      "Complete social posts with visuals",
      "Brand-consistent social content",
      "Bulk social media generation",
      "Small business social marketing"
    ],
    "steps": [
      "Sign up at predis.ai and set up your brand kit.",
      "Enter a topic or product and select your platform.",
      "AI generates post copy and branded visual — edit and schedule or download."
    ],
    "url": "https://predis.ai",
    "tips": [
      "Give it your product/brand info once so generated posts and captions stay on-brand across platforms.",
      "Use its competitor analysis feature to see what's working for similar accounts before generating your own content.",
      "Generate carousel and video posts directly, not just static images — that's where it saves the most manual design time.",
      "Schedule directly from the app to keep content generation and publishing in one workflow."
    ],
    "faqs": [
      {
        "q": "What is Predis.ai best for?",
        "a": "Generating ready-to-post social media content (captions, carousels, videos) tailored to a brand, plus competitor insights."
      },
      {
        "q": "Which platforms does Predis.ai support?",
        "a": "Instagram, Facebook, LinkedIn, and other major social platforms for both content generation and scheduling."
      }
    ]
  },
  {
    "name": "Lately AI",
    "domain": "lately.ai",
    "icon": "♻️",
    "pricing": "Paid",
    "category": "Marketing",
    "shortDescription": "AI that repurposes long content into social posts.",
    "fullDescription": "Lately AI analyses your best-performing social content to learn your brand voice, then automatically repurposes long-form content — blog posts, podcasts, videos, whitepapers — into dozens of platform-optimised social media posts.",
    "bestFor": [
      "Content repurposing at scale",
      "Learning and replicating brand voice",
      "Podcast and blog to social posts",
      "Enterprise content marketing teams"
    ],
    "steps": [
      "Connect your social channels at lately.ai to train the AI on your voice.",
      "Upload a piece of long-form content (blog, podcast transcript, video).",
      "AI generates a batch of social posts — review, edit, and schedule."
    ],
    "url": "https://lately.ai",
    "tips": [
      "Feed it your long-form content (podcasts, videos, blogs) — Lately's core strength is repurposing, not generating from scratch.",
      "Let its AI learn from your top-performing past posts to guide tone and format for new ones.",
      "Use it to generate weeks of social content from a single long-form piece rather than writing each post manually.",
      "Review brand voice settings carefully; repurposed content should still sound like you, not generic AI."
    ],
    "faqs": [
      {
        "q": "What is Lately AI best for?",
        "a": "Turning long-form content like podcasts, webinars, and blog posts into dozens of social media posts automatically."
      },
      {
        "q": "Who uses Lately AI?",
        "a": "Marketing teams and agencies that produce long-form content and want to maximize social distribution from it."
      }
    ]
  },
  {
    "name": "Clearscope",
    "domain": "clearscope.io",
    "icon": "📈",
    "pricing": "Paid",
    "category": "Marketing",
    "shortDescription": "AI content optimization tool for better SEO rankings.",
    "fullDescription": "Clearscope analyses top-ranking pages for your target keyword and generates a real-time content grading report showing which terms and topics you need to cover. It integrates with Google Docs and WordPress for in-editor optimisation.",
    "bestFor": [
      "SEO content optimisation",
      "Content briefs for writers",
      "Google Docs SEO integration",
      "Editorial content strategy"
    ],
    "steps": [
      "Create a report at clearscope.io by entering your target keyword.",
      "Review the recommended terms and content grade targets.",
      "Write or paste your content into the editor and optimise to hit an A or A+ grade."
    ],
    "url": "https://clearscope.io",
    "tips": [
      "Write to the target content grade, but don't force every suggested keyword in — natural writing still ranks better than keyword-stuffed copy.",
      "Use Clearscope's outline suggestions before drafting, not just as a post-write checklist.",
      "Compare your draft against top-ranking competitors it surfaces, not just the raw score.",
      "Re-run reports periodically — 'ranking' keywords shift over time as competitors update content."
    ],
    "faqs": [
      {
        "q": "What is Clearscope best for?",
        "a": "Optimizing content to rank well by comparing your draft against real top-ranking pages for a target keyword."
      },
      {
        "q": "How is it different from Surfer SEO?",
        "a": "Both grade content against competitors; Clearscope is often seen as more enterprise-focused and integrates tightly with Google Docs and WordPress."
      }
    ]
  },
  {
    "name": "Brand24",
    "domain": "brand24.com",
    "icon": "📣",
    "pricing": "Freemium",
    "category": "Marketing",
    "shortDescription": "AI media monitoring and social listening tool.",
    "fullDescription": "Brand24 monitors millions of online sources — social media, news, blogs, forums, podcasts — for mentions of your brand, competitors, or keywords in real time. AI sentiment analysis and influence scoring help you prioritise which mentions to act on.",
    "bestFor": [
      "Brand reputation monitoring",
      "Competitor tracking",
      "PR crisis detection",
      "Influencer identification"
    ],
    "steps": [
      "Sign up at brand24.com and enter your brand name as a keyword.",
      "Configure additional keywords (competitors, products, industry terms).",
      "Monitor the feed and set up instant alerts for negative mentions."
    ],
    "url": "https://brand24.com",
    "tips": [
      "Set up brand and competitor keyword tracking on day one — the AI sentiment analysis is only useful once mentions are flowing in.",
      "Use sentiment trends to catch a PR issue early, before it snowballs across social and news.",
      "Filter by influence score to focus on mentions from accounts that actually move opinion.",
      "Export weekly reports to share brand-health trends with stakeholders, not just raw mention counts."
    ],
    "faqs": [
      {
        "q": "What is Brand24 best for?",
        "a": "AI-powered social listening and sentiment analysis — tracking brand mentions across social media, news, and forums."
      },
      {
        "q": "Does Brand24 track competitors too?",
        "a": "Yes — you can track competitor brand mentions and sentiment alongside your own for comparison."
      }
    ]
  },
  {
    "name": "DataRobot",
    "domain": "datarobot.com",
    "icon": "🤖",
    "pricing": "Paid",
    "category": "Analytics",
    "shortDescription": "Enterprise AI platform for predictive analytics.",
    "fullDescription": "DataRobot is an enterprise AutoML platform that automates the end-to-end process of building, deploying, and monitoring machine learning models. Business analysts and data scientists can build production-grade predictive models without writing ML code.",
    "bestFor": [
      "Enterprise AutoML",
      "Predictive model deployment",
      "Business forecasting at scale",
      "Model monitoring and governance"
    ],
    "steps": [
      "Contact DataRobot at datarobot.com to start a trial.",
      "Upload your dataset and select the target column to predict.",
      "DataRobot trains hundreds of models, selects the best, and deploys it to an API."
    ],
    "url": "https://datarobot.com",
    "tips": [
      "Start with a well-labeled dataset and a clear target metric — DataRobot's AutoML strength shows most on structured business data.",
      "Use its automated model comparison to see multiple algorithms ranked, rather than committing to one approach upfront.",
      "Review model explainability reports before deploying — enterprise use often requires justifying predictions.",
      "Leverage MLOps monitoring to catch model drift after deployment, not just at training time."
    ],
    "faqs": [
      {
        "q": "What is DataRobot best for?",
        "a": "End-to-end enterprise machine learning: automated model building, deployment, and monitoring at scale."
      },
      {
        "q": "Who uses DataRobot?",
        "a": "Data science teams at larger organizations that need to build, deploy, and govern many predictive models."
      }
    ]
  },
  {
    "name": "Polymer",
    "domain": "polymersearch.com",
    "icon": "🔮",
    "pricing": "Freemium",
    "category": "Analytics",
    "shortDescription": "Turn spreadsheets into interactive AI-powered dashboards.",
    "fullDescription": "Polymer transforms spreadsheets and CSV files into interactive, shareable dashboards in minutes — no SQL or BI expertise required. Its AI automatically suggests the most insightful charts and lets you query your data in natural language.",
    "bestFor": [
      "Spreadsheet-to-dashboard conversion",
      "Non-technical data visualisation",
      "Shareable team dashboards",
      "Natural language data queries"
    ],
    "steps": [
      "Upload your spreadsheet or CSV at polymersearch.com.",
      "AI suggests dashboard layouts and chart types automatically.",
      "Customise and share a link to your interactive dashboard."
    ],
    "url": "https://polymersearch.com",
    "tips": [
      "Upload a spreadsheet and let Polymer auto-suggest visualizations rather than building charts manually from scratch.",
      "Use its no-code dashboard sharing to give stakeholders live, interactive views instead of static exported charts.",
      "Ask it questions in plain English about your data to skip manual filtering and pivoting.",
      "Reuse dashboard templates across similar datasets to save setup time on recurring reports."
    ],
    "faqs": [
      {
        "q": "What is Polymer best for?",
        "a": "No-code, AI-assisted data visualization and dashboards from spreadsheets, marketing data, and other sources."
      },
      {
        "q": "Do I need to know SQL or coding?",
        "a": "No — Polymer is built for non-technical users to explore and visualize data without writing queries."
      }
    ]
  },
  {
    "name": "Hex",
    "domain": "hex.tech",
    "icon": "⬡",
    "pricing": "Freemium",
    "category": "Analytics",
    "shortDescription": "Collaborative AI data science notebook and app builder.",
    "fullDescription": "Hex is a modern data workspace where analysts and data scientists collaborate on notebooks combining SQL, Python, and interactive charts. Its Magic AI feature generates and explains SQL and Python code from natural language, accelerating analysis.",
    "bestFor": [
      "Data analysis collaboration",
      "AI-assisted SQL and Python",
      "Shareable interactive notebooks",
      "Modern BI and analytics teams"
    ],
    "steps": [
      "Sign up at hex.tech — free for individual use.",
      "Create a new project and connect your data warehouse.",
      "Use Magic AI to generate SQL queries from plain-English questions."
    ],
    "url": "https://hex.tech",
    "tips": [
      "Use its AI to generate a starting SQL/Python query from a plain-English question, then refine manually for precision.",
      "Build reusable notebooks for recurring analyses rather than starting fresh each time.",
      "Share interactive apps built from notebooks so non-technical stakeholders can explore data themselves.",
      "Combine SQL and Python cells in one notebook when a single language isn't enough for the analysis."
    ],
    "faqs": [
      {
        "q": "What is Hex best for?",
        "a": "Collaborative data science and analytics notebooks with AI-assisted query generation, popular with data teams."
      },
      {
        "q": "Is Hex only for data scientists?",
        "a": "Its notebooks are built for technical users, but the interactive apps it produces are designed for non-technical stakeholders too."
      }
    ]
  },
  {
    "name": "Equals",
    "domain": "equals.com",
    "icon": "🟰",
    "pricing": "Freemium",
    "category": "Analytics",
    "shortDescription": "AI-powered spreadsheet with live data connections.",
    "fullDescription": "Equals is a next-generation spreadsheet that connects directly to databases, data warehouses, and APIs. Its AI Copilot writes SQL queries from plain English, automatically builds charts, and helps non-technical users analyse live data.",
    "bestFor": [
      "Live database-connected spreadsheets",
      "SQL generation from plain English",
      "Startup and SaaS analytics",
      "Replacing manual data exports"
    ],
    "steps": [
      "Connect your database at equals.com — Postgres, MySQL, Snowflake, and more.",
      "Open a new sheet and ask AI Copilot to write your first query.",
      "Build charts from query results and share your live spreadsheet with your team."
    ],
    "url": "https://equals.com",
    "tips": [
      "Connect your data sources (Stripe, database, warehouse) directly rather than manually exporting CSVs into the spreadsheet.",
      "Use its AI formula assistant to describe what you want in plain English instead of recalling exact spreadsheet syntax.",
      "Build live dashboards from spreadsheet models so numbers update automatically instead of going stale.",
      "Use version history to track model changes over time, especially for shared financial models."
    ],
    "faqs": [
      {
        "q": "What is Equals best for?",
        "a": "A modern spreadsheet with live data connections and AI assistance, popular for startup finance and reporting."
      },
      {
        "q": "How is Equals different from Google Sheets?",
        "a": "Equals focuses on live database/API connections and AI formula help, aimed more squarely at business reporting than general spreadsheet use."
      }
    ]
  },
  {
    "name": "Deepnote",
    "domain": "deepnote.com",
    "icon": "📓",
    "pricing": "Freemium",
    "category": "Analytics",
    "shortDescription": "AI-enhanced collaborative data science notebooks.",
    "fullDescription": "Deepnote is a cloud-based data science notebook that supports Python and SQL with real-time collaboration like Google Docs. Its AI features auto-complete code, explain errors, and generate analyses from natural language queries.",
    "bestFor": [
      "Collaborative data science",
      "Python and SQL notebooks",
      "AI-assisted code generation",
      "Sharing reproducible analyses"
    ],
    "steps": [
      "Sign up at deepnote.com — free for individuals.",
      "Create a project and connect your data source.",
      "Write code with AI autocomplete or use the AI chat to generate entire analysis blocks."
    ],
    "url": "https://deepnote.com",
    "tips": [
      "Use its AI copilot to generate starter code and explanations directly inside notebook cells.",
      "Connect data warehouses directly rather than uploading static files, so notebooks reflect current data.",
      "Use real-time collaboration to work on the same notebook simultaneously with teammates, like a Google Doc for data science.",
      "Publish notebooks as shareable reports for stakeholders who don't need to touch the underlying code."
    ],
    "faqs": [
      {
        "q": "What is Deepnote best for?",
        "a": "Collaborative, cloud-based data science notebooks with built-in AI assistance and easy sharing."
      },
      {
        "q": "How is Deepnote different from Jupyter?",
        "a": "It adds real-time collaboration, cloud infrastructure, and an AI copilot on top of a familiar notebook experience."
      }
    ]
  },
  {
    "name": "Pitch",
    "domain": "pitch.com",
    "icon": "🎯",
    "pricing": "Freemium",
    "category": "Presentations",
    "shortDescription": "Collaborative presentation tool with AI writing assistance.",
    "fullDescription": "Pitch is a modern presentation platform built for teams, with real-time collaboration, version history, and AI-assisted content generation. Its AI can generate entire slide decks from a brief, write speaker notes, and suggest visual improvements.",
    "bestFor": [
      "Team presentation collaboration",
      "Investor pitch decks",
      "AI-generated slide content",
      "Modern design templates"
    ],
    "steps": [
      "Sign up at pitch.com — free for individuals and small teams.",
      "Start from a template or let AI generate a deck from your topic.",
      "Collaborate in real time, assign slides to teammates, and share a live link."
    ],
    "url": "https://pitch.com",
    "tips": [
      "Start from a template matched to your deck's purpose (pitch, update, proposal) rather than a blank canvas.",
      "Use its real-time collaboration for team decks — multiple people editing simultaneously beats passing one file around.",
      "Check analytics on sent decks to see which slides viewers actually spend time on.",
      "Keep a shared brand template so every team's deck looks consistent without manual policing."
    ],
    "faqs": [
      {
        "q": "What is Pitch best for?",
        "a": "Team-based presentation creation with strong collaboration, templates, and analytics on deck engagement."
      },
      {
        "q": "How is Pitch different from Google Slides?",
        "a": "Pitch is built specifically for modern team workflows with deck analytics and more polished default design."
      }
    ]
  },
  {
    "name": "Presentations.ai",
    "domain": "presentations.ai",
    "icon": "🪄",
    "pricing": "Freemium",
    "category": "Presentations",
    "shortDescription": "AI that generates complete slide decks from a prompt.",
    "fullDescription": "Presentations.ai generates complete, professionally designed slide decks from a single text description. Specify your topic, audience, and style, and the AI produces a full deck with layouts, content, and visuals ready to present or customise.",
    "bestFor": [
      "Instant full deck generation",
      "Non-designers needing polished slides",
      "Quick pitch or proposal decks",
      "Multiple design style options"
    ],
    "steps": [
      "Visit presentations.ai and describe your presentation topic.",
      "Choose a design style from the generated options.",
      "Edit individual slides and download as PPTX or share a link."
    ],
    "url": "https://presentations.ai",
    "tips": [
      "Describe your audience and goal clearly in the prompt — the generated structure adapts based on who you're presenting to.",
      "Use the brand kit feature to keep AI-generated decks consistent with your visual identity automatically.",
      "Regenerate individual slides rather than the whole deck when only one section needs rework.",
      "Export early to check formatting in PowerPoint/Google Slides if that's your final destination."
    ],
    "faqs": [
      {
        "q": "What is Presentations.ai best for?",
        "a": "Generating full, styled presentations from a prompt or outline, with brand-consistent design applied automatically."
      },
      {
        "q": "Can I edit the generated slides?",
        "a": "Yes — output lands in an editable deck you can adjust manually after generation."
      }
    ]
  },
  {
    "name": "Slidesgo",
    "domain": "slidesgo.com",
    "icon": "🎨",
    "pricing": "Freemium",
    "category": "Presentations",
    "shortDescription": "AI-generated Google Slides and PowerPoint templates.",
    "fullDescription": "Slidesgo offers thousands of free, professionally designed presentation templates for Google Slides and PowerPoint, plus an AI presentation maker that generates custom decks from a topic description. Freepik integration adds AI-generated images directly to slides.",
    "bestFor": [
      "Free professional slide templates",
      "Google Slides and PowerPoint users",
      "AI-customised template generation",
      "Education and business presentations"
    ],
    "steps": [
      "Go to slidesgo.com and search for your topic or use the AI maker.",
      "Choose a template and click Edit in Google Slides or download for PowerPoint.",
      "Replace placeholder content with your own and add AI images via Freepik."
    ],
    "url": "https://slidesgo.com",
    "tips": [
      "Search by topic or use case first — Slidesgo's real strength is its massive library of ready-made templates, not open generation.",
      "Use its AI presentation maker for a first draft, then swap in a Slidesgo template for stronger visual polish.",
      "Filter templates by style (creative, business, education) to match your audience faster.",
      "Export to Google Slides or PowerPoint depending on where you'll do final edits."
    ],
    "faqs": [
      {
        "q": "What is Slidesgo best for?",
        "a": "A huge library of professionally designed presentation templates, now paired with AI generation tools."
      },
      {
        "q": "Does Slidesgo work with PowerPoint?",
        "a": "Yes — templates and AI-generated decks can be downloaded for both Google Slides and PowerPoint."
      }
    ]
  },
  {
    "name": "Kustomer",
    "domain": "kustomer.com",
    "icon": "💁",
    "pricing": "Paid",
    "category": "Customer Support",
    "shortDescription": "AI-driven CRM platform for customer service teams.",
    "fullDescription": "Kustomer is a customer service CRM that gives agents a complete timeline of every customer interaction across all channels. Its AI features include automated routing, suggested responses, sentiment analysis, and a self-service bot.",
    "bestFor": [
      "Omnichannel customer service CRM",
      "Full customer conversation history",
      "AI-assisted agent responses",
      "High-touch customer service teams"
    ],
    "steps": [
      "Contact Kustomer at kustomer.com to start a trial.",
      "Import customer data and connect your support channels.",
      "Use AI routing rules and suggested replies to speed up agent response times."
    ],
    "url": "https://kustomer.com",
    "tips": [
      "Centralize customer data (orders, history, past chats) into one timeline so AI responses have full context, not fragments.",
      "Start AI automation on your highest-volume, lowest-complexity queries (order status, returns) before expanding scope.",
      "Use its AI-suggested responses as agent-assist first, then graduate to full automation once accuracy is proven.",
      "Monitor CSAT alongside deflection rate — resolving fast but poorly costs more in the long run."
    ],
    "faqs": [
      {
        "q": "What is Kustomer?",
        "a": "An AI-powered customer service CRM that unifies customer data and conversations across channels, with automation built in."
      },
      {
        "q": "Who is Kustomer for?",
        "a": "Mid-size to large companies wanting a unified customer view alongside AI-assisted support automation."
      }
    ]
  },
  {
    "name": "Gladly",
    "domain": "gladly.com",
    "icon": "😊",
    "pricing": "Paid",
    "category": "Customer Support",
    "shortDescription": "AI customer service platform centered around people, not tickets.",
    "fullDescription": "Gladly is a customer service platform built around the customer rather than tickets. It provides a lifelong conversation view across all channels and uses AI for hero (agent) assistance, self-service, and proactive outreach, popular with retail and DTC brands.",
    "bestFor": [
      "Retail and DTC customer service",
      "People-first support approach",
      "Lifetime customer conversation view",
      "High-value customer relationships"
    ],
    "steps": [
      "Contact Gladly at gladly.com to arrange an enterprise demo.",
      "Connect your support channels and import customer data.",
      "Configure AI-powered self-service and agent assist features."
    ],
    "url": "https://gladly.com",
    "tips": [
      "Center support around the customer, not the ticket — Gladly's model keeps full conversation history across channels tied to one person.",
      "Let its AI handle simple, repetitive requests so agents focus on complex or high-value customers.",
      "Use its unified timeline to spot repeat issues from the same customer before they escalate.",
      "Review AI-automated resolutions periodically to ensure tone matches your brand's customer service style."
    ],
    "faqs": [
      {
        "q": "What is Gladly?",
        "a": "A customer service platform built around a lifelong customer conversation history rather than individual tickets, with AI automation layered in."
      },
      {
        "q": "How is Gladly different from Zendesk?",
        "a": "Gladly organizes support around the customer as a person across all channels, rather than around individual, disconnected tickets."
      }
    ]
  },
  {
    "name": "Askli",
    "domain": "www.askli.co",
    "icon": "🔗",
    "pricing": "Freemium",
    "category": "Customer Support",
    "shortDescription": "Build a website assistant that answers questions from business content.",
    "fullDescription": "Test what happens when a question is outside the knowledge base. Give people a reliable path to support.",
    "bestFor": [
      "Website support",
      "Product FAQs",
      "Customer onboarding"
    ],
    "steps": [
      "Start with public help articles.",
      "Test several common questions and one that the articles do not cover.",
      "Verify each answer and the fallback before publishing."
    ],
    "url": "https://www.askli.co"
  },
  {
    "name": "Botpress",
    "domain": "botpress.com",
    "icon": "🤖",
    "pricing": "Freemium",
    "category": "Customer Support",
    "shortDescription": "Open-source AI chatbot platform for developers.",
    "fullDescription": "Botpress is an open-source conversational AI platform for building sophisticated chatbots with LLM integration, visual flow builder, and multi-channel deployment. Its Studio IDE lets developers build enterprise chatbots with full code control.",
    "bestFor": [
      "Developer-built custom chatbots",
      "Open-source chatbot platform",
      "Complex conversational flows",
      "Enterprise chatbot deployment"
    ],
    "steps": [
      "Sign up at botpress.com or self-host the open-source version.",
      "Use the visual Studio to design conversation flows.",
      "Integrate LLM knowledge bases and deploy to your website, WhatsApp, or Slack."
    ],
    "url": "https://botpress.com",
    "tips": [
      "Design the conversation flow visually first, then layer in AI/LLM steps for open-ended questions the flow doesn't cover.",
      "Use its knowledge base connector to ground answers in your actual docs rather than relying on the model's general knowledge.",
      "Test extensively in the built-in emulator before deploying to a live channel.",
      "Start with one channel (website widget) and expand to others (Slack, WhatsApp) once the core flow is solid."
    ],
    "faqs": [
      {
        "q": "What is Botpress best for?",
        "a": "Building custom AI chatbots with visual flow design plus LLM-powered open-ended responses, popular with developers."
      },
      {
        "q": "Is Botpress open source?",
        "a": "Yes — it has an open-source core, alongside a hosted cloud offering for teams that don't want to self-manage."
      }
    ]
  },
  {
    "name": "Beamery",
    "domain": "beamery.com",
    "icon": "🌟",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI talent lifecycle management platform.",
    "fullDescription": "Beamery is a talent lifecycle management platform that uses AI to match candidates to roles, infer skills from job history, identify internal mobility opportunities, and predict workforce trends — giving large enterprises a strategic view of their talent.",
    "bestFor": [
      "Enterprise talent management",
      "Skills-based hiring",
      "Internal mobility programmes",
      "Workforce planning and forecasting"
    ],
    "steps": [
      "Contact Beamery at beamery.com for an enterprise demo.",
      "Integrate with your existing ATS and HRIS systems.",
      "Use AI talent matching and skills inference to find the best fit candidates."
    ],
    "url": "https://beamery.com",
    "tips": [
      "Let its AI build and continuously refresh talent pools from your existing candidate database, not just new applicants.",
      "Use predictive analytics to identify which passive candidates are likely open to new roles right now.",
      "Personalize nurture campaigns by candidate segment rather than sending identical messages to everyone.",
      "Track diversity metrics through the funnel to catch bias early in sourcing and outreach."
    ],
    "faqs": [
      {
        "q": "What is Beamery?",
        "a": "An AI-powered talent CRM that helps large companies build, manage, and engage talent pools for recruiting."
      },
      {
        "q": "Who is Beamery for?",
        "a": "Large organizations with high-volume, ongoing recruiting needs that want a CRM-style approach to talent pipelines."
      }
    ]
  },
  {
    "name": "Eightfold AI",
    "domain": "eightfold.ai",
    "icon": "♾️",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI talent intelligence platform for hiring and retention.",
    "fullDescription": "Eightfold AI uses a deep-learning talent intelligence platform to match candidates to roles based on potential rather than just keywords. It helps enterprises with talent acquisition, retention, diversity hiring, and workforce planning at scale.",
    "bestFor": [
      "Skills-based talent matching",
      "Diversity and inclusion hiring",
      "Workforce intelligence",
      "Large-scale talent acquisition"
    ],
    "steps": [
      "Contact Eightfold at eightfold.ai for an enterprise demonstration.",
      "Integrate with your current ATS and HR data sources.",
      "Use Talent Intelligence dashboards to identify hiring and retention opportunities."
    ],
    "url": "https://eightfold.ai",
    "tips": [
      "Use its skills-based matching to surface candidates who fit the role even without exact keyword matches on their resume.",
      "Let it identify internal mobility candidates before external sourcing — often the fastest, cheapest fill.",
      "Review its bias-reduction features and audit outcomes regularly for fairness compliance.",
      "Feed it your full talent data (not just active applicants) so its predictions reflect your whole workforce."
    ],
    "faqs": [
      {
        "q": "What is Eightfold AI?",
        "a": "An AI talent intelligence platform used for skills-based candidate matching, internal mobility, and workforce planning."
      },
      {
        "q": "Who uses Eightfold AI?",
        "a": "Large enterprises focused on skills-based hiring, internal mobility, and long-term workforce planning."
      }
    ]
  },
  {
    "name": "Greenhouse AI",
    "domain": "greenhouse.com",
    "icon": "🌱",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI-enhanced applicant tracking and hiring platform.",
    "fullDescription": "Greenhouse is one of the most widely used applicant tracking systems, with AI features for job description optimisation, candidate scoring, interview question suggestions, and hiring analytics to eliminate bias and improve structured hiring.",
    "bestFor": [
      "Structured hiring processes",
      "ATS with AI assist",
      "Interview calibration",
      "Data-driven hiring decisions"
    ],
    "steps": [
      "Set up Greenhouse at greenhouse.com and connect your job boards.",
      "Use AI Assist to write inclusive job descriptions.",
      "Configure scorecards and let AI surface the best-matched applicants."
    ],
    "url": "https://greenhouse.com",
    "tips": [
      "Use AI-assisted job description generation, then edit for your actual team's voice and specific requirements.",
      "Let it summarize long candidate feedback threads for hiring managers who don't have time to read everything.",
      "Use structured interview kits alongside AI summaries to keep hiring decisions consistent and defensible.",
      "Review AI-surfaced candidate matches as one input, not a replacement for recruiter judgment."
    ],
    "faqs": [
      {
        "q": "What is Greenhouse AI?",
        "a": "AI features inside the Greenhouse applicant tracking system — job description generation, candidate summarization, and structured hiring support."
      },
      {
        "q": "Who uses Greenhouse?",
        "a": "Companies of many sizes using Greenhouse as their core applicant tracking and structured hiring system."
      }
    ]
  },
  {
    "name": "Findem",
    "domain": "findem.ai",
    "icon": "🔍",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI talent search with attribute-based candidate discovery.",
    "fullDescription": "Findem uses AI and what it calls '3D data' — combining professional profiles, company data, and time-series signals — to surface uniquely qualified passive candidates. It identifies talent based on rich attributes like career trajectory and company growth signals.",
    "bestFor": [
      "Passive candidate sourcing",
      "Data-enriched talent search",
      "Diversity sourcing goals",
      "Reducing agency dependency"
    ],
    "steps": [
      "Contact Findem at findem.ai to set up your account.",
      "Define your ideal candidate profile using attribute-based search.",
      "Launch automated outreach campaigns to sourced candidates."
    ],
    "url": "https://findem.ai",
    "tips": [
      "Use its people-data search to find candidates by skills and career trajectory, not just current job title.",
      "Combine it with your ATS so sourced candidates flow directly into your existing hiring pipeline.",
      "Use predictive attributes (likelihood to move) to prioritize outreach to warmer prospects first.",
      "Review diversity analytics on sourced pools to catch narrow sourcing patterns early."
    ],
    "faqs": [
      {
        "q": "What is Findem?",
        "a": "An AI talent data platform that sources and ranks candidates using deep people-data signals beyond resumes and job titles."
      },
      {
        "q": "Who is Findem for?",
        "a": "Talent teams that want data-driven sourcing and analytics beyond what a standard ATS or LinkedIn search provides."
      }
    ]
  },
  {
    "name": "Leena AI",
    "domain": "leena.ai",
    "icon": "🤖",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI employee experience and HR helpdesk platform.",
    "fullDescription": "Leena AI is an autonomous HR agent that handles employee queries about policies, benefits, payroll, and onboarding across chat interfaces. It integrates with HRIS systems like Workday and SAP SuccessFactors to resolve HR tickets without human intervention.",
    "bestFor": [
      "HR query automation",
      "Employee onboarding assistance",
      "HR ticket deflection",
      "Workday and SAP SuccessFactors integration"
    ],
    "steps": [
      "Contact Leena AI at leena.ai to start an enterprise pilot.",
      "Connect your HRIS and upload HR policy documents.",
      "Deploy the assistant on Slack, Teams, or your intranet for employees."
    ],
    "url": "https://leena.ai",
    "tips": [
      "Train its HR chatbot on your policies and FAQs first — most employee questions are repetitive and answerable from docs alone.",
      "Use it to automate routine HR requests (leave balance, payslips) so HR staff focus on complex cases.",
      "Set escalation paths for sensitive topics (harassment, grievances) so those always reach a human.",
      "Review chat analytics to find common employee questions your policies don't clearly answer yet."
    ],
    "faqs": [
      {
        "q": "What is Leena AI?",
        "a": "An AI-powered employee experience platform that automates HR queries and requests via a conversational assistant."
      },
      {
        "q": "Who uses Leena AI?",
        "a": "Mid-size to large companies wanting to automate routine HR support and employee self-service."
      }
    ]
  },
  {
    "name": "Manatal",
    "domain": "manatal.com",
    "icon": "👥",
    "pricing": "Paid",
    "category": "HR & Recruiting",
    "shortDescription": "AI recruitment software for agencies and HR teams.",
    "fullDescription": "Manatal is an affordable AI-powered ATS designed for recruitment agencies and SMB HR teams. It enriches candidate profiles with LinkedIn and social data, scores candidates against job requirements, and provides AI-generated recommendations.",
    "bestFor": [
      "Recruitment agencies",
      "SMB hiring teams",
      "Candidate scoring and ranking",
      "Affordable ATS with AI features"
    ],
    "steps": [
      "Review Manatal’s plans and choose a test workspace.",
      "Post jobs and import or manually add candidates.",
      "Use AI scoring to rank applicants and review AI-recommended candidates first."
    ],
    "url": "https://manatal.com",
    "tips": [
      "Let its AI recommend candidate-job matches from your existing database before sourcing externally.",
      "Use the resume parsing to auto-populate candidate profiles instead of manual data entry.",
      "Set up pipeline stages that match your actual hiring process so reporting reflects reality.",
      "Use its social media enrichment to get a fuller candidate picture before first contact."
    ],
    "faqs": [
      {
        "q": "What is Manatal best for?",
        "a": "AI-assisted applicant tracking and recruiting for small-to-mid-size agencies and in-house teams on a budget."
      },
      {
        "q": "Is Manatal good for recruiting agencies?",
        "a": "Yes — it's popular with agencies for its candidate matching, pipeline management, and lower cost versus enterprise ATS platforms."
      }
    ]
  },
  {
    "name": "Trullion",
    "domain": "trullion.com",
    "icon": "📑",
    "pricing": "Paid",
    "category": "Finance",
    "shortDescription": "AI accounting and lease management platform.",
    "fullDescription": "Trullion is an AI-powered accounting platform that automates complex lease accounting (ASC 842, IFRS 16) and revenue recognition (ASC 606). It extracts data from contracts using AI, posts entries to your ERP, and maintains the audit trail.",
    "bestFor": [
      "Lease accounting automation",
      "Revenue recognition compliance",
      "Contract data extraction",
      "Audit-ready financial reporting"
    ],
    "steps": [
      "Contact Trullion at trullion.com to start a pilot.",
      "Upload your contracts — AI extracts key terms automatically.",
      "Review AI-generated journal entries and push to your ERP."
    ],
    "url": "https://trullion.com",
    "tips": [
      "Feed it lease and revenue contracts directly — Trullion's AI extraction is built specifically for accounting compliance documents.",
      "Use it to automate lease accounting (ASC 842/IFRS 16) calculations rather than manual spreadsheet tracking.",
      "Reconcile AI-extracted contract terms against source documents periodically to catch extraction errors.",
      "Use its audit trail features to simplify external audits with automatic documentation."
    ],
    "faqs": [
      {
        "q": "What is Trullion?",
        "a": "An AI accounting platform focused on automating lease accounting, revenue recognition, and audit compliance from contracts."
      },
      {
        "q": "Who uses Trullion?",
        "a": "Finance and accounting teams managing complex lease or revenue recognition compliance requirements."
      }
    ]
  },
  {
    "name": "Booke AI",
    "domain": "booke.ai",
    "icon": "📚",
    "pricing": "Freemium",
    "category": "Finance",
    "shortDescription": "AI-powered bookkeeping automation for accountants.",
    "fullDescription": "Booke AI automates bookkeeping reconciliation using AI that categorises transactions, identifies anomalies, and resolves discrepancies with explainability. It integrates with QuickBooks and Xero, and its client portal streamlines document collection.",
    "bestFor": [
      "Automated transaction categorisation",
      "Bookkeeping reconciliation",
      "QuickBooks and Xero users",
      "Accounting firms serving SMBs"
    ],
    "steps": [
      "Connect your QuickBooks or Xero account at booke.ai.",
      "AI automatically categorises uncategorised transactions.",
      "Review AI suggestions, accept in bulk, and export the clean data."
    ],
    "url": "https://booke.ai",
    "tips": [
      "Connect your bookkeeping software directly so AI categorization applies to real transactions automatically.",
      "Review AI-suggested categorizations weekly rather than trusting them blindly, especially early on.",
      "Use its client communication automation to chase missing receipts/documents without manual follow-up.",
      "Set custom rules for recurring vendors so categorization gets more accurate over time."
    ],
    "faqs": [
      {
        "q": "What is Booke AI?",
        "a": "An AI bookkeeping automation tool that categorizes transactions and communicates with clients for accounting firms."
      },
      {
        "q": "Who uses Booke AI?",
        "a": "Accounting firms and bookkeepers looking to automate transaction categorization and reduce manual client back-and-forth."
      }
    ]
  },
  {
    "name": "Planful",
    "domain": "planful.com",
    "icon": "📋",
    "pricing": "Paid",
    "category": "Finance",
    "shortDescription": "AI financial planning and analysis platform.",
    "fullDescription": "Planful is a cloud-based financial planning and analysis platform with AI-powered forecasting, scenario modelling, and reporting. Finance teams use it to replace spreadsheet-based budgeting with collaborative, automated planning cycles.",
    "bestFor": [
      "FP&A and budgeting automation",
      "Financial scenario modelling",
      "Replacing Excel-based planning",
      "CFO and finance team reporting"
    ],
    "steps": [
      "Contact Planful at planful.com to schedule a demo.",
      "Connect your ERP and historical financial data.",
      "Build your budget model and run AI-assisted forecast scenarios."
    ],
    "url": "https://planful.com",
    "tips": [
      "Use its AI-driven forecasting to model scenarios (best/worst/likely case) rather than relying on a single static forecast.",
      "Connect actuals directly from your ERP so variance analysis updates automatically instead of manual reconciliation.",
      "Use collaborative planning features so department heads submit budgets directly into the same system.",
      "Review AI anomaly flags in actuals monthly to catch reporting errors early."
    ],
    "faqs": [
      {
        "q": "What is Planful?",
        "a": "An AI-enhanced financial planning and analysis (FP&A) platform for budgeting, forecasting, and reporting."
      },
      {
        "q": "Who uses Planful?",
        "a": "Finance teams at mid-size to large companies managing budgeting, forecasting, and financial reporting."
      }
    ]
  },
  {
    "name": "HiBob FP&A",
    "domain": "www.hibob.com",
    "icon": "🧩",
    "pricing": "Paid",
    "category": "Finance",
    "shortDescription": "Build budgets and compare forecasts with actual results in HiBob.",
    "fullDescription": "Use a small example to confirm that the periods, units and account mappings match the source data.",
    "bestFor": [
      "Budget review",
      "Forecasts",
      "Variance analysis"
    ],
    "steps": [
      "Set up a sample period.",
      "Map the same accounts in the budget and actuals.",
      "Reconcile totals before interpreting any differences."
    ],
    "url": "https://www.hibob.com"
  },
  {
    "name": "Stampli",
    "domain": "stampli.com",
    "icon": "🏷️",
    "pricing": "Paid",
    "category": "Finance",
    "shortDescription": "AI accounts payable and invoice management.",
    "fullDescription": "Stampli is an AP automation platform that uses AI (Billy the Bot) to learn your company's coding patterns and auto-code invoices. Its communication hub keeps all invoice-related conversations on the invoice itself, eliminating email chains.",
    "bestFor": [
      "Accounts payable automation",
      "Invoice coding and approval",
      "AP team collaboration",
      "ERP-agnostic AP solution"
    ],
    "steps": [
      "Contact Stampli at stampli.com to set up your account.",
      "Connect your ERP — Stampli integrates with 70+ systems.",
      "Billy the Bot learns your coding patterns within the first few invoices."
    ],
    "url": "https://stampli.com",
    "tips": [
      "Let its AI auto-code invoices based on historical patterns, then review exceptions rather than every invoice manually.",
      "Use its centralized communication feature to keep all invoice-related questions attached to that specific invoice.",
      "Set approval workflows matching your actual finance hierarchy so routing reflects real sign-off requirements.",
      "Monitor AI coding accuracy by vendor and correct systematic misclassifications early."
    ],
    "faqs": [
      {
        "q": "What is Stampli?",
        "a": "An AI-powered accounts payable automation platform that codes, routes, and manages invoice approvals for finance teams."
      },
      {
        "q": "Who uses Stampli?",
        "a": "Finance and accounts payable teams looking to automate invoice processing and centralize approval communication."
      }
    ]
  },
  {
    "name": "Vena",
    "domain": "venasolutions.com",
    "icon": "💹",
    "pricing": "Paid",
    "category": "Finance",
    "shortDescription": "AI-powered FP&A and corporate performance management.",
    "fullDescription": "Vena is a financial planning and analysis platform that uses Excel as its interface — keeping the familiarity finance teams love while adding a centralised database, workflow automation, and AI-powered forecasting. Ideal for mid-market companies.",
    "bestFor": [
      "Excel-based FP&A modernisation",
      "Mid-market financial planning",
      "Budget and forecast automation",
      "Finance teams attached to Excel"
    ],
    "steps": [
      "Contact Vena at venasolutions.com to start a pilot.",
      "Install the Vena Excel add-in and connect your data sources.",
      "Use existing Excel models inside Vena with added workflow and AI features."
    ],
    "url": "https://venasolutions.com",
    "tips": [
      "Use Vena's Excel-native interface if your team already lives in spreadsheets — it layers automation on familiar tools rather than replacing them.",
      "Connect source systems directly so budget versus actuals updates automatically instead of manual data pulls.",
      "Use its AI-assisted forecasting for scenario modeling alongside your existing Excel templates.",
      "Set up approval workflows so budget submissions follow a clear, auditable process."
    ],
    "faqs": [
      {
        "q": "What is Vena?",
        "a": "An FP&A platform built around Excel, adding AI-assisted forecasting, workflow, and reporting on top of a familiar spreadsheet interface."
      },
      {
        "q": "Who uses Vena?",
        "a": "Finance teams that want to keep working in Excel while adding automation, workflow, and AI forecasting on top."
      }
    ]
  },
  {
    "name": "Brex AI",
    "domain": "brex.com",
    "icon": "💳",
    "pricing": "Freemium",
    "category": "Finance",
    "shortDescription": "AI-powered spend management and corporate cards.",
    "fullDescription": "Brex is a spend management platform for startups and growing companies with AI-powered features for automatic expense categorisation, spend insights, budget alerts, and a built-in AI assistant that answers finance questions from your own spending data.",
    "bestFor": [
      "Startup expense management",
      "Corporate card with AI insights",
      "Automated expense reporting",
      "Finance AI on your own spend data"
    ],
    "steps": [
      "Review eligibility and account terms on the Brex website.",
      "Issue cards to employees and set smart spending limits.",
      "Use the AI assistant to query your spending data and surface insights."
    ],
    "url": "https://brex.com",
    "tips": [
      "Let its AI auto-categorize and flag expenses so finance reviews exceptions instead of every transaction.",
      "Use real-time spend limits and controls to prevent budget overruns before they happen, not just report on them after.",
      "Connect it to your accounting software so categorized transactions sync automatically at month-end.",
      "Review AI-flagged anomalies (unusual spend patterns) promptly — they're often the earliest sign of an issue."
    ],
    "faqs": [
      {
        "q": "What is Brex AI?",
        "a": "AI features inside the Brex corporate card and spend management platform — automated expense categorization, anomaly detection, and controls."
      },
      {
        "q": "Who uses Brex?",
        "a": "Startups and growing companies using Brex corporate cards and spend management with built-in AI expense automation."
      }
    ]
  },
  {
    "name": "Krea",
    "domain": "krea.ai",
    "icon": "🖍️",
    "pricing": "Freemium",
    "category": "Images",
    "shortDescription": "Real-time AI image generation and upscaling as you draw.",
    "fullDescription": "Krea is a real-time AI image tool that generates and transforms visuals as you sketch, type, or adjust a reference. Its live canvas updates instantly, and it includes high-quality upscaling and enhancement — making it popular with designers who want fast, iterative visual exploration.",
    "bestFor": [
      "Real-time image generation",
      "Upscaling and enhancing images",
      "Fast visual iteration and moodboards",
      "Turning rough sketches into renders"
    ],
    "steps": [
      "Sign up at krea.ai and open the real-time canvas.",
      "Type a prompt or drop in a reference image and watch it render live.",
      "Adjust your prompt or sketch, then upscale and export the result."
    ],
    "url": "https://krea.ai",
    "tips": [
      "Use real-time mode to iterate on a sketch or rough image live — Krea updates generation as you draw or type.",
      "Feed it a reference image alongside your prompt for stronger style and composition control.",
      "Use its upscaler on any image (AI-generated or not) to boost resolution cleanly for print or detail work.",
      "Try video generation mode for quick motion concepts before committing to a heavier tool like Runway."
    ],
    "faqs": [
      {
        "q": "What is Krea best for?",
        "a": "Real-time AI image generation, upscaling, and rapid creative iteration from sketches or text."
      },
      {
        "q": "Does Krea do video too?",
        "a": "Yes — Krea has expanded into AI video generation alongside its core image tools."
      }
    ]
  },
  {
    "name": "Lovable",
    "domain": "lovable.dev",
    "icon": "💗",
    "pricing": "Freemium",
    "category": "Coding",
    "shortDescription": "Build full web apps from a text prompt, no coding required.",
    "fullDescription": "Lovable turns plain-English descriptions into working full-stack web apps. It generates the UI, wires up logic, and can connect a backend — letting non-developers and developers alike ship a functional app from a prompt and refine it conversationally.",
    "bestFor": [
      "Building web apps without code",
      "Rapid MVP and prototype creation",
      "Turning ideas into working software",
      "Non-developers shipping real apps"
    ],
    "steps": [
      "Go to lovable.dev and describe the app you want to build.",
      "Review the generated app and refine it with follow-up prompts.",
      "Connect a backend if needed, then publish or export your code."
    ],
    "url": "https://lovable.dev",
    "tips": [
      "Describe the app you want in plain language, including key screens and core actions — Lovable builds a working full-stack app from that description.",
      "Iterate conversationally: ask for specific changes ('add a login page', 'make the button blue') rather than regenerating from scratch.",
      "Review and understand the generated code before shipping anything handling real user data or payments.",
      "Use it for prototypes and MVPs first; validate the idea fast, then harden the code for production."
    ],
    "faqs": [
      {
        "q": "What is Lovable best for?",
        "a": "Building working web apps and prototypes from natural-language descriptions, without writing code manually."
      },
      {
        "q": "Can Lovable build production apps?",
        "a": "It's strongest for rapid prototyping and MVPs; production apps typically need a developer review pass on generated code before scaling."
      }
    ]
  },
  {
    "name": "ElevenLabs",
    "domain": "elevenlabs.io",
    "icon": "🗣️",
    "pricing": "Freemium",
    "category": "Music",
    "shortDescription": "Lifelike AI voice generation, text-to-speech, and voice cloning.",
    "fullDescription": "ElevenLabs is the leading AI voice platform, producing remarkably natural text-to-speech across many languages, plus voice cloning and dubbing. It's widely used for audiobooks, video narration, podcasts, and app voiceovers where realistic, emotive speech matters.",
    "bestFor": [
      "Realistic text-to-speech narration",
      "Voice cloning and custom voices",
      "Audiobook and video voiceover",
      "Multilingual dubbing"
    ],
    "steps": [
      "Sign in at elevenlabs.io.",
      "Pick or clone a voice, then paste the text you want spoken.",
      "Adjust stability and style settings, then generate and download the audio."
    ],
    "url": "https://elevenlabs.io",
    "tips": [
      "Punctuation drives delivery — commas, dashes, and ellipses change pacing more than any setting; write the script like a voice actor's copy.",
      "Lower the Stability slider for expressive, emotional reads; raise it for consistent narration and audiobooks.",
      "Generate long scripts in chunks of a few paragraphs — quality and consistency drop on very long single generations.",
      "Voice cloning needs clean samples: a few minutes of clear, single-speaker audio beats an hour of noisy recordings."
    ],
    "faqs": [
      {
        "q": "Can I clone my own voice legally?",
        "a": "Yes — cloning your own voice is exactly the intended use. Cloning someone else's voice without explicit permission violates ElevenLabs' terms and, increasingly, the law in many places."
      },
      {
        "q": "How realistic are the voices?",
        "a": "Among the best available — for narration and conversational content most listeners can't reliably tell. Highly emotional acting is still where human voice actors win."
      }
    ]
  },
  {
    "name": "Gemini Notebook",
    "domain": "notebook.google.com",
    "icon": "📓",
    "pricing": "Freemium",
    "category": "Research",
    "shortDescription": "Ask questions about a collection of sources and trace answers back to the passages.",
    "fullDescription": "Previously known as NotebookLM. Start with two sources that disagree and check each citation before relying on the summary.",
    "bestFor": [
      "Study guides",
      "Source comparison",
      "Reading notes"
    ],
    "steps": [
      "Create a notebook and add sources you have permission to use.",
      "Ask which claims appear in both sources and which appear in only one.",
      "Open the citations and check the original wording."
    ],
    "url": "https://notebook.google.com"
  },
  {
    "name": "Granola",
    "domain": "granola.ai",
    "icon": "🥣",
    "pricing": "Freemium",
    "category": "Productivity",
    "shortDescription": "AI notepad that transcribes meetings and polishes your notes.",
    "fullDescription": "Granola is an AI notepad for meetings that listens in the background, transcribes the conversation, and combines it with your own typed notes to produce a clean, organised summary — no meeting bot required.",
    "bestFor": [
      "Transcribing meetings automatically",
      "Turning rough notes into clean summaries",
      "Capturing action items from calls",
      "Bot-free meeting notes"
    ],
    "steps": [
      "Download Granola from granola.ai and grant microphone access.",
      "Type quick notes during your meeting while Granola transcribes in the background.",
      "Review the AI-polished summary and share or export it afterward."
    ],
    "url": "https://granola.ai",
    "tips": [
      "Let it run silently during meetings — Granola's edge is turning your own rough notes into a clean summary, not just transcribing.",
      "Add a few keywords or bullets during the call; the AI enriches sparse notes far better than starting from nothing.",
      "Use generated summaries to auto-draft follow-up emails right after a call instead of writing from scratch.",
      "Review action items before sending — verify names and deadlines the AI inferred are correct."
    ],
    "faqs": [
      {
        "q": "What is Granola best for?",
        "a": "Turning your own light meeting notes into clean, structured summaries and action items without full transcription overhead."
      },
      {
        "q": "How is Granola different from Otter.ai?",
        "a": "Granola focuses on enhancing your own brief notes into polished summaries, rather than producing a full verbatim transcript like Otter."
      }
    ]
  }
];

export function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const PRICING_STYLES: Record<string, { badge: string; label: string }> = {
  Free: { badge: "border border-[#aaff00]/40 text-[#aaff00]", label: "FREE" },
  Freemium: { badge: "border border-[#1877F2]/30 bg-[#1877F2]/10 text-[#4da3ff]", label: "FREEMIUM" },
  Paid: { badge: "border border-[#e41e3f]/50 bg-[#e41e3f]/15 text-[#ff5c78]", label: "PAID" },
};
