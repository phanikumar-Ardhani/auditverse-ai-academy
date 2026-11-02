import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { scenarios } from "@/data/content";
import { DemoBadge, PageHeader, Panel, ProgressBar, Tag } from "@/components/kit";
import { cn } from "@/lib/utils";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/simulator")({
  head: () => pageHead("Audit Simulator", "Practise audit scenarios: evidence review, control testing, findings and remediation."),
  component: Simulator,
});

function Simulator() {
  const [sel, setSel] = useState(scenarios[0]?.id ?? "");
  const s = scenarios.find((x) => x.id === sel);
  if (!s) return null;
  return (
    <>
      <PageHeader eyebrow="Audit Simulator" title="Practise real-world audit engagements" description="Work through scenarios from planning to remediation." actions={<DemoBadge />} />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-3">
          {scenarios.map((x) => (
            <button key={x.id} onClick={() => setSel(x.id)} aria-pressed={sel === x.id}
              className={cn("w-full rounded-xl border bg-card p-4 text-left shadow-card transition", sel === x.id ? "border-cyan ring-1 ring-cyan" : "hover:border-cyan/60")}>
              <div className="mb-2 flex gap-2"><Tag tone="cyan">{x.area}</Tag><Tag tone="outline">{x.difficulty}</Tag></div>
              <p className="font-semibold">{x.title}</p>
              <p className="mb-3 text-xs text-muted-foreground">{x.client}</p>
              <ProgressBar value={x.progress} />
            </button>
          ))}
        </div>
        <Panel>
          <h2 className="text-xl font-semibold">{s.title}</h2>
          <p className="text-sm text-muted-foreground">{s.client}</p>
          <p className="mt-4">{s.brief}</p>
          <ol className="mt-6 space-y-3">
            {s.steps.map((st, i) => (
              <li key={st.name} className="flex items-center gap-3 rounded-lg border p-3">
                {st.done ? <CheckCircle2 className="h-5 w-5 text-success" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
                <span className="flex-1 font-medium">{i + 1}. {st.name}</span>
                <Tag tone={st.done ? "success" : "outline"}>{st.done ? "Complete" : "Pending"}</Tag>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-muted-foreground">Interactive evidence and grading will be added in a later build.</p>
        </Panel>
      </div>
    </>
  );
}
