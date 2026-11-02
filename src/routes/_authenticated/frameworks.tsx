import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { frameworks, frameworkCategories } from "@/data/content";
import { EmptyState, FilterChips, NotYetNotice, PageHeader, Panel, SearchBox, Tag } from "@/components/kit";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/frameworks")({
  head: () => pageHead("Framework Library", "Searchable catalogue of COBIT, ISO 27001, NIST, SOX, COSO, SOC 2, GDPR, AI RMF, ISO 42001 and more."),
  component: Frameworks,
});

function Frameworks() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof frameworkCategories)[number]>("All");
  const list = useMemo(() => frameworks.filter((f) => (cat === "All" || f.category === cat) && [f.name, f.full, f.focus, f.publisher, ...f.tags].join(" ").toLowerCase().includes(q.toLowerCase())), [q, cat]);
  return (
    <>
      <PageHeader eyebrow="Framework Library" title="Framework catalogue" description="Short study summaries of widely used governance, security, privacy and AI frameworks." />
      <div className="mb-6"><NotYetNotice>Demo summaries for learning only — not a complete or verified regulatory library. Always consult the official publisher's text.</NotYetNotice></div>
      <div className="mb-6 space-y-4"><SearchBox value={q} onChange={setQ} placeholder="Search frameworks, publishers, topics…" /><FilterChips options={frameworkCategories} value={cat} onChange={setCat} /></div>
      {list.length === 0 ? <EmptyState title="No frameworks match" text="Try another keyword." /> : (
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((f) => (
            <Panel key={f.id} className="hover:border-cyan">
              <div className="flex items-start justify-between gap-3">
                <div><h3 className="font-semibold">{f.name}</h3><p className="text-sm text-muted-foreground">{f.full}</p></div>
                <Tag tone="cyan">{f.category}</Tag>
              </div>
              <p className="mt-3 text-sm">{f.focus}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground">Publisher: {f.publisher}</span>
                {f.tags.map((t) => <Tag key={t} tone="outline">{t}</Tag>)}
              </div>
            </Panel>
          ))}
        </div>
      )}
    </>
  );
}
