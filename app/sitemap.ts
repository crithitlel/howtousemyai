import { MetadataRoute } from "next";
import { TOOLS, slugify } from "@/lib/tools";
import { WORKFLOWS } from "@/lib/workflows";
import { activeTags } from "@/lib/tags";
import { COMPARE_SLUGS } from "@/lib/compareSlugs";
import { PROMPT_SLUGS } from "@/lib/prompts";
import { GLOSSARY_SLUGS } from "@/lib/glossary";

const BASE_URL = "https://howtousemyai.com";

const USE_CASES = [
  "writing", "coding", "image-generation", "video", "music",
  "research", "productivity", "marketing", "seo", "social-media",
  "design", "presentations", "data-analysis", "automation", "customer-support",
  "education", "translation", "audio", "sales", "email", "resume", "legal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const toolPages = TOOLS.map((tool) => ({
    url: `${BASE_URL}/tools/${slugify(tool.name)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // "[Tool] Alternatives" pages — high-intent long-tail queries.
  const alternativesPages = TOOLS.map((tool) => ({
    url: `${BASE_URL}/alternatives/${slugify(tool.name)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const useCasePages = USE_CASES.map((useCase) => ({
    url: `${BASE_URL}/best-ai-for/${useCase}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const comparePages = [...COMPARE_SLUGS].map((slug) => ({
    url: `${BASE_URL}/compare/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const promptPages = PROMPT_SLUGS.map((slug) => ({
    url: `${BASE_URL}/prompts/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const glossaryPages = GLOSSARY_SLUGS.map((slug) => ({
    url: `${BASE_URL}/glossary/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Workflow playbooks — the core differentiator; high-value how-to content.
  const workflowPages = WORKFLOWS.map((w) => ({
    url: `${BASE_URL}/workflows/${w.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Tag landing pages — only those that actually carry tools (mirror generateStaticParams).
  const tagPages = activeTags().map((t) => ({
    url: `${BASE_URL}/tags/${t.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/recommend`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/best-ai-for`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/lab`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/workflows`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/free`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/compare`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${BASE_URL}/prompts`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.75 },
    {
      url: `${BASE_URL}/submit`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/disclosure`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    ...workflowPages,
    ...useCasePages,
    ...comparePages,
    ...promptPages,
    ...glossaryPages,
    { url: BASE_URL + "/glossary", lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: BASE_URL + "/calculator", lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    ...tagPages,
    ...toolPages,
    ...alternativesPages,
  ];
}
