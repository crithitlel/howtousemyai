import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import WorkflowCard from "../components/WorkflowCard";
import { WORKFLOWS } from "@/lib/workflows";


export const metadata = {
  alternates: { canonical: "/workflows" },
  title: `AI Workflows: Complete Multi-Tool Playbooks — HowToUseMyAI`,
  description:
    "Step-by-step AI workflows that chain the right tools together to finish real tasks — write a blog post, make a video, launch a campaign, ship a web app. Each step names a tool and tells you exactly what to do.",
  openGraph: {
    title: `AI Workflows: Complete Multi-Tool Playbooks`,
    description:
      "Don't just find one tool — learn the whole workflow. Research → writing → images → voice → video → publishing, with the right AI at every step.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `AI Workflows: Complete Multi-Tool Playbooks`,
    description:
      "Step-by-step AI workflows that chain the right tools together to finish real-world tasks.",
  },
};

export default function WorkflowsIndexPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader active="/workflows" />

      <main className="v2-page">
        <div className="v2-pagehead">
          <div className="v2-crumb">
            <Link href="/">HOME</Link>
            <i>{"//"}</i>
            <span className="v2-crumb-cur">WORKFLOWS</span>
          </div>
          <h1 className="v2-pagetitle">AI workflows</h1>
          <p className="v2-pagelead">Choose a project and follow the steps, from the first prompt to the finished result.</p>
          
        </div>

        <div className="wf-grid">
          {WORKFLOWS.map((w,index) => <WorkflowCard key={w.slug} w={w} index={index}/>)}
        </div>

        <div className="v2-ctapanel v2-panel">
          <i className="v2-cb v2-cb-tl" /><i className="v2-cb v2-cb-tr" /><i className="v2-cb v2-cb-bl" /><i className="v2-cb v2-cb-br" />
          <p>Have a task that isn&apos;t listed? Get a tool stack matched to your exact goal.</p>
          <Link href="/recommend" className="v2-ctabtn">
            ◆ FIND YOUR MATCH
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
