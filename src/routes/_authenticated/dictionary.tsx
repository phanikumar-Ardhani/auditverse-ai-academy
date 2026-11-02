import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { terms } from "@/data/content";
import { DemoBadge, EmptyState, FilterChips, PageHeader, Panel, SearchBox, Tag } from "@/components/kit";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/dictionary")({
  head: () => pageHead("Universal Dictionary", "Technical terms, full forms, acronyms, synonyms and examples for audit and security."),
  component: Dictionary,
});

const areas = ["All", ...Array.from(new Set(terms.map((t) => t.area)))] as const;

function Dictionary() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState<string>("All");
  const list = useMemo(() => terms.filter((t) => (area === "All" || t.area === area) && [t.term, t.full, t.definition, ...t.synonyms].join(" ").toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.term.localeCompare(b.term)), [q, area]);
  return (
    <>
      <PageHeader eyebrow="Universal Dictionary" title="Speak the language of assurance" description="Acronyms, full forms, definitions, synonyms and practical examples." actions={<DemoBadge />} />
      <div className="mb-6 space-y-4"><SearchBox value={q} onChange={setQ} placeholder="Search a term, acronym or synonym…" /><FilterChips options={areas} value={area} onChange={setArea} /></div>
      {list.length === 0 ? <EmptyState title="No terms found" text="Try another word." /> : (
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((t) => (
            <Panel key={t.term}>
              <div className="flex items-start justify-between gap-2">
                <div><h3 className="text-lg font-semibold">{t.term}</h3>{t.full !== "—" && <p className="text-sm text-accent-foreground">{t.full}</p>}</div>
                <Tag tone="cyan">{t.area}</Tag>
              </div>
              <p className="mt-3 text-sm">{t.definition}</p>
              <p className="mt-3 rounded-lg bg-muted p-3 text-sm"><span className="font-medium">Example: </span>{t.example}</p>
              <div className="mt-3 flex flex-wrap gap-1.5"><span className="text-xs text-muted-foreground">Synonyms:</span>{t.synonyms.map((s) => <Tag key={s} tone="outline">{s}</Tag>)}</div>
            </Panel>
          ))}
        </div>
      )}
    </>
  );
}
