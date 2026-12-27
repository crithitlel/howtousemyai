import Link from "next/link";
import { type WORKFLOWS, toolsInWorkflow } from "@/lib/workflows";

const DIFF_CLASS: Record<string, string> = {
  Beginner: "wf-diff-beg",
  Intermediate: "wf-diff-int",
  Advanced: "wf-diff-adv",
};

export default function WorkflowCard({w,index,heading:Title="h2"}:{
  w:(typeof WORKFLOWS)[number]; index:number; heading?:"h2"|"h3";
}) {
  return (
    <Link prefetch={false} href={`/workflows/${w.slug}`} className="v2-panel wf-card">
      <div className="wf-card-top">
        <span className="wf-card-ico">{String(index+1).padStart(2,"0")}</span>
        <span className={`wf-diff ${DIFF_CLASS[w.difficulty]}`}>{w.difficulty}</span>
      </div>
      <Title className="wf-card-title">{w.title}</Title>
      <p className="wf-card-tagline">{w.tagline}</p>
      <div className="wf-card-flow">
        {w.steps.map((s, i) => (
          <span key={s.phase} className="wf-flow-step">
            <span className="wf-flow-name">{s.phase}</span>
            {i < w.steps.length - 1 && <span className="wf-flow-arrow">→</span>}
          </span>
        ))}
      </div>
      <div className="wf-card-foot">
        <span className="wf-card-meta">{w.time}</span>
        <span className="wf-card-meta">{toolsInWorkflow(w).length} tools</span>
        <span className="wf-card-go">View steps →</span>
      </div>
    </Link>
  );
}
