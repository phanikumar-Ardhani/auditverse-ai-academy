import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookOpen, Clock } from "lucide-react";
import { courses, courseTracks } from "@/data/content";
import { DemoBadge, EmptyState, FilterChips, PageHeader, Panel, ProgressBar, SearchBox, Tag } from "@/components/kit";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/academy")({
  head: () => pageHead("Learning Academy", "Courses for ITGC, ITAC, IT audit, cybersecurity, risk management and AI governance."),
  component: Academy,
});

function Academy() {
  const [q, setQ] = useState("");
  const [track, setTrack] = useState<(typeof courseTracks)[number]>("All");
  const list = useMemo(() => courses.filter((c) => (track === "All" || c.track === track) && (c.title + c.summary).toLowerCase().includes(q.toLowerCase())), [q, track]);
  return (
    <>
      <PageHeader eyebrow="Learning Academy" title="Build audit-ready expertise" description="Structured courses from foundations to advanced practice." actions={<DemoBadge />} />
      <div className="mb-6 space-y-4"><SearchBox value={q} onChange={setQ} placeholder="Search courses…" /><FilterChips options={courseTracks} value={track} onChange={setTrack} /></div>
      {list.length === 0 ? <EmptyState title="No courses found" text="Try a different search or track." /> : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((c) => (
            <Panel key={c.id} className="flex flex-col transition hover:-translate-y-0.5 hover:border-cyan">
              <div className="mb-3 flex items-center justify-between"><Tag tone="cyan">{c.track}</Tag><Tag tone="outline">{c.level}</Tag></div>
              <h3 className="font-semibold leading-snug">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{c.summary}</p>
              <div className="my-4 flex gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{c.lessons} lessons</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{c.hours} h</span>
              </div>
              <ProgressBar value={c.progress} label={c.progress === 100 ? "Completed" : c.progress ? "In progress" : "Not started"} />
            </Panel>
          ))}
        </div>
      )}
    </>
  );
}
