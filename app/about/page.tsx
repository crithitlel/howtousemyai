import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { TOOLS } from "@/lib/tools";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About — HowToUseMyAI",
  description:
    "HowToUseMyAI is a hand-picked directory of AI tools with plain-English instructions, honest pricing labels, and step-by-step guides.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <main className="v2-page">
        <div className="v2-pagehead">
          <div className="v2-crumb">
            <Link href="/">HOME</Link>
            <i aria-hidden="true">{"//"}</i>
            <span className="v2-crumb-cur">ABOUT</span>
          </div>
          <h1 className="v2-pagetitle">About HowToUseMyAI</h1>
          <p className="v2-pagelead">
            Why this site exists, how we pick tools, and how to put a new one on the map.
          </p>
        </div>

        <div className="v2-prose">
          <section>
            <h2>What This Site Is</h2>
            <p>
              Describe a task and the site searches {TOOLS.length} tools by name, category and capability.
              You can also compare two tools, copy a prompt or follow a workflow from start to finish.
            </p>
          </section>

          <section>
            <h2>How We Pick Tools</h2>
            <p>
              We group tools by the job they help you do. Search results weigh the words in your request,
              the capabilities listed for each tool and a small preference for featured tools.
              Check the provider’s pricing and privacy terms before you pay or upload sensitive files.
              <Link href="/disclosure"> Read our affiliate disclosure.</Link>
            </p>
          </section>

          <section>
            <h2>Suggest a Tool</h2>
            <p>
              Found an AI tool we should know about? Submit it through the{" "}
              <Link href="/submit">Submit a Tool</Link> page and we will review it. We read every
              submission.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
