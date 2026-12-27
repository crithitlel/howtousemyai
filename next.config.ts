import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() { return [
  {
    "source": "/tools/sora",
    "destination": "/tools/google-flow",
    "permanent": false
  },
  {
    "source": "/alternatives/sora",
    "destination": "/alternatives/google-flow",
    "permanent": false
  },
  {
    "source": "/prompts/sora",
    "destination": "/prompts/google-flow",
    "permanent": false
  },
  {
    "source": "/tools/dall-e-3",
    "destination": "/tools/chatgpt-images",
    "permanent": false
  },
  {
    "source": "/alternatives/dall-e-3",
    "destination": "/alternatives/chatgpt-images",
    "permanent": false
  },
  {
    "source": "/prompts/dall-e-3",
    "destination": "/prompts/chatgpt-images",
    "permanent": false
  },
  {
    "source": "/tools/imagen-3",
    "destination": "/tools/nano-banana",
    "permanent": false
  },
  {
    "source": "/alternatives/imagen-3",
    "destination": "/alternatives/nano-banana",
    "permanent": false
  },
  {
    "source": "/tools/notebooklm",
    "destination": "/tools/gemini-notebook",
    "permanent": false
  },
  {
    "source": "/alternatives/notebooklm",
    "destination": "/alternatives/gemini-notebook",
    "permanent": false
  },
  {
    "source": "/prompts/notebooklm",
    "destination": "/prompts/gemini-notebook",
    "permanent": false
  },
  {
    "source": "/tools/amazon-codewhisperer",
    "destination": "/tools/kiro",
    "permanent": false
  },
  {
    "source": "/alternatives/amazon-codewhisperer",
    "destination": "/alternatives/kiro",
    "permanent": false
  },
  {
    "source": "/tools/windsurf",
    "destination": "/tools/devin-desktop",
    "permanent": false
  },
  {
    "source": "/alternatives/windsurf",
    "destination": "/alternatives/devin-desktop",
    "permanent": false
  },
  {
    "source": "/tools/phrasee",
    "destination": "/tools/jacquard",
    "permanent": false
  },
  {
    "source": "/alternatives/phrasee",
    "destination": "/alternatives/jacquard",
    "permanent": false
  },
  {
    "source": "/tools/fetcher",
    "destination": "/tools/juicebox",
    "permanent": false
  },
  {
    "source": "/alternatives/fetcher",
    "destination": "/alternatives/juicebox",
    "permanent": false
  },
  {
    "source": "/tools/chaindesk",
    "destination": "/tools/askli",
    "permanent": false
  },
  {
    "source": "/alternatives/chaindesk",
    "destination": "/alternatives/askli",
    "permanent": false
  },
  {
    "source": "/tools/mosaic-tech",
    "destination": "/tools/hibob-fp-a",
    "permanent": false
  },
  {
    "source": "/alternatives/mosaic-tech",
    "destination": "/alternatives/hibob-fp-a",
    "permanent": false
  },
  {
    "source": "/tools/continue",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/alternatives/continue",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/tools/clockwise",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/alternatives/clockwise",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/tools/rays",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/alternatives/rays",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/tools/sourcegraph-cody",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/alternatives/sourcegraph-cody",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/tools/clio",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/alternatives/clio",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/tools/recently-ai",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/alternatives/recently-ai",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/tools/codeium",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/alternatives/codeium",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/tools/playground-ai",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/alternatives/playground-ai",
    "destination": "/tools",
    "permanent": false
  },
  {
    "source": "/compare/midjourney-vs-dall-e-3",
    "destination": "/compare/midjourney-vs-chatgpt-images",
    "permanent": false
  },
  {
    "source": "/compare/dall-e-3-vs-stable-diffusion",
    "destination": "/compare/chatgpt-images-vs-stable-diffusion",
    "permanent": false
  },
  {
    "source": "/compare/rytr-vs-writesonic",
    "destination": "/compare",
    "permanent": false
  },
  {
    "source": "/compare/rytr-vs-copy-ai",
    "destination": "/compare",
    "permanent": false
  },
  {
    "source": "/compare/dall-e-3-vs-adobe-firefly",
    "destination": "/compare/chatgpt-images-vs-adobe-firefly",
    "permanent": false
  }
]; },
};

export default nextConfig;
