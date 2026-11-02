import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BrainCircuit, Gauge, Scale, ShieldAlert, Syringe } from "lucide-react";
import { labModules } from "@/data/content";
import { IconTile, NotYetNotice, PageHeader, Panel, Tag } from "@/components/kit";
import { cn } from "@/lib/utils";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/ai-lab")({
  head: () => pageHead("AI Audit & Compliance Lab", "Explore AI governance, model risk, prompt injection, AI security and regulatory compliance."),
  component: AiLab,
});

const icons = { gov: BrainCircuit, mrm: Gauge, pi: Syringe, sec: ShieldAlert, reg: Scale } as const;

function AiLab() {
  const [active, setActive] = useState(labModules[0]?.id ?? "");
  const m = labModules.find((x) => x.id === active);
  if (!m) return null;
  return (
    <>
      <PageHeader eyebrow="AI Audit & Compliance Lab" title="Audit AI with confidence" description="Hands-on modules for assessing AI systems and their controls." />
      <div className="mb-6"><NotYetNotice>Interactive AI exercises are not connected yet. Modules below are static learning outlines.</NotYetNotice></div>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="flex gap-2 overflow-x-auto lg:flex-col" role="tablist">
          {labModules.map((x) => (
            <button key={x.id} role="tab" aria-selected={active === x.id} onClick={() => setActive(x.id)}
              className={cn("flex shrink-0 items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition", active === x.id ? "border-cyan bg-card shadow-card" : "bg-transparent text-muted-foreground hover:bg-card")}>
              {(() => { const I = icons[x.id as keyof typeof icons]; return <I className="h-4 w-4 text-cyan" />; })()}{x.title}
            </button>
          ))}
        </div>
        <Panel>
          <div className="flex items-center gap-3"><IconTile icon={icons[m.id as keyof typeof icons]} /><h2 className="text-xl font-semibold">{m.title}</h2></div>
          <p className="mt-3 text-muted-foreground">{m.desc}</p>
          <h3 className="mt-6 mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Topics</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {m.topics.map((t, i) => (
              <div key={t} className="rounded-lg border p-4"><Tag tone="outline" className="mb-2">Lesson {i + 1}</Tag><p className="font-medium">{t}</p></div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
