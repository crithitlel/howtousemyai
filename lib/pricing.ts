export interface PricedTool {
  name: string; // must match lib/tools.ts
  toolSlug: string; // for /tools/[slug] link
  pricingUrl: string; // official pricing page
}

export const PRICED_TOOLS: PricedTool[] = [
  { name: "ChatGPT", toolSlug: "chatgpt", pricingUrl: "https://chatgpt.com/pricing/" },
  { name: "Claude", toolSlug: "claude", pricingUrl: "https://claude.com/pricing" },
  { name: "Gemini", toolSlug: "gemini", pricingUrl: "https://one.google.com/about/google-ai-plans/" },
  { name: "Perplexity", toolSlug: "perplexity", pricingUrl: "https://www.perplexity.ai/pro" },
  { name: "Midjourney", toolSlug: "midjourney", pricingUrl: "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans" },
  { name: "Grammarly", toolSlug: "grammarly", pricingUrl: "https://www.grammarly.com/premium" },
  { name: "Jasper", toolSlug: "jasper", pricingUrl: "https://www.jasper.ai/pricing" },
  { name: "Notion AI", toolSlug: "notion-ai", pricingUrl: "https://www.notion.com/pricing" },
  { name: "GitHub Copilot", toolSlug: "github-copilot", pricingUrl: "https://github.com/features/copilot/plans" },
  { name: "Cursor", toolSlug: "cursor", pricingUrl: "https://cursor.com/pricing" },
  { name: "ElevenLabs", toolSlug: "elevenlabs", pricingUrl: "https://elevenlabs.io/pricing" },
  { name: "Runway", toolSlug: "runway", pricingUrl: "https://runwayml.com/pricing" },
  { name: "Canva AI", toolSlug: "canva-ai", pricingUrl: "https://www.canva.com/pricing/" },
  { name: "Gamma", toolSlug: "gamma", pricingUrl: "https://gamma.app/pricing" },
  { name: "Descript", toolSlug: "descript", pricingUrl: "https://www.descript.com/pricing" },
  { name: "Synthesia", toolSlug: "synthesia", pricingUrl: "https://www.synthesia.io/pricing" },
  { name: "Surfer SEO", toolSlug: "surfer-seo", pricingUrl: "https://surferseo.com/pricing/" },
  { name: "Semrush", toolSlug: "semrush", pricingUrl: "https://www.semrush.com/prices/" },
  { name: "Leonardo.ai", toolSlug: "leonardo-ai", pricingUrl: "https://leonardo.ai/pricing/" },
  { name: "Suno", toolSlug: "suno", pricingUrl: "https://suno.com/pricing" },
  { name: "Superhuman", toolSlug: "superhuman", pricingUrl: "https://superhuman.com/pricing" },
  { name: "Kagi", toolSlug: "kagi", pricingUrl: "https://kagi.com/pricing" },
];

export const PRICED_TOOL_NAMES = PRICED_TOOLS.map((t) => t.name);
