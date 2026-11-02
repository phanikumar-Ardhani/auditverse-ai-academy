import { createFileRoute } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { certifications } from "@/data/content";
import { IconTile, NotYetNotice, PageHeader, Panel, ProgressBar, Tag } from "@/components/kit";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/certifications")({
  head: () => pageHead("Certification Academy", "Study paths for CISA, CIA, CISSP, ISC2 CC and other professional certifications."),
  component: Certs,
});

function Certs() {
  return (
    <>
      <PageHeader eyebrow="Certification Academy" title="Professional certification paths" description="Independent study paths organised by exam domain." />
      <div className="mb-6"><NotYetNotice>AuditVerse AI is not affiliated with or endorsed by ISACA, The IIA, ISC2, IAPP or any certifying body. Domain outlines are demo data — check the official exam outline.</NotYetNotice></div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {certifications.map((c) => (
          <Panel key={c.id} className="flex flex-col">
            <div className="flex items-center gap-3"><IconTile icon={Award} /><div><h3 className="font-semibold">{c.name}</h3><p className="text-xs text-muted-foreground">{c.body}</p></div><Tag tone="outline" className="ml-auto">{c.level}</Tag></div>
            <p className="mt-3 text-sm">{c.full}</p>
            <ul className="my-4 flex-1 space-y-1.5 text-sm text-muted-foreground">
              {c.domains.map((d, i) => <li key={d} className="flex gap-2"><span className="font-medium text-cyan">{i + 1}</span>{d}</li>)}
            </ul>
            <ProgressBar value={c.progress} label="Study path progress" />
          </Panel>
        ))}
      </div>
    </>
  );
}
