import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarClock, ClipboardCheck, Clock, Flame } from "lucide-react";
import { courses, scenarios, upcomingTasks, certifications } from "@/data/content";
import { DemoBadge, IconTile, Panel, ProgressBar, ProgressRing, Tag } from "@/components/kit";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/")({
  head: () => pageHead("Dashboard", "Your learning progress, recent courses, tasks and audit simulation progress."),
  component: Dashboard,
});

function Dashboard() {
  const recent = courses.filter((c) => c.progress > 0 && c.progress < 100).slice(0, 4);
  const overall = Math.round(courses.reduce((a, c) => a + c.progress, 0) / courses.length);
  const stats = [
    { label: "Courses in progress", value: recent.length, icon: BookOpen },
    { label: "Learning hours", value: "23.5", icon: Clock },
    { label: "Day streak", value: 6, icon: Flame },
    { label: "Simulations active", value: scenarios.filter((s) => s.progress > 0).length, icon: ClipboardCheck },
  ];
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl bg-hero p-6 text-primary-foreground sm:p-8">
        <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <DemoBadge className="mb-3" />
            <h1 className="text-2xl font-semibold sm:text-3xl">Welcome back, Auditor</h1>
            <p className="mt-2 text-primary-foreground/75">Continue where you left off across IT audit, cybersecurity and AI governance.</p>
            <Link to="/academy" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2.5 text-sm font-semibold text-cyan-foreground transition hover:opacity-90">
              Resume learning <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex items-center gap-4 rounded-xl bg-primary-foreground/10 p-4 backdrop-blur">
            <div className="rounded-full bg-card p-1"><ProgressRing value={overall} /></div>
            <div><p className="text-sm text-primary-foreground/70">Overall progress</p><p className="font-display text-lg font-semibold">{courses.length} courses tracked</p></div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Panel key={s.label} className="flex items-center gap-3 p-4">
            <IconTile icon={s.icon} />
            <div><p className="font-display text-xl font-semibold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
          </Panel>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Recently viewed courses" className="lg:col-span-2" action={<Link to="/academy" className="text-sm text-accent-foreground hover:underline">View all</Link>}>
          <ul className="divide-y">
            {recent.map((c) => (
              <li key={c.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:gap-6">
                <div className="min-w-0 flex-1"><Tag tone="cyan" className="mb-1">{c.track}</Tag><p className="truncate font-medium">{c.title}</p></div>
                <div className="sm:w-48"><ProgressBar value={c.progress} label={`${c.lessons} lessons`} /></div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Upcoming learning tasks">
          <ul className="space-y-3">
            {upcomingTasks.map((t) => (
              <li key={t.title} className="flex gap-3 rounded-lg border p-3">
                <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <div className="min-w-0"><p className="text-sm font-medium">{t.title}</p><p className="text-xs text-muted-foreground">{t.course} · {t.due}</p></div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Audit simulation progress" action={<Link to="/simulator" className="text-sm text-accent-foreground hover:underline">Open simulator</Link>}>
          <div className="space-y-4">{scenarios.map((s) => <ProgressBar key={s.id} value={s.progress} label={s.title} />)}</div>
        </Panel>
        <Panel title="Certification paths" action={<Link to="/certifications" className="text-sm text-accent-foreground hover:underline">All paths</Link>}>
          <div className="space-y-4">{certifications.filter((c) => c.progress > 0).map((c) => <ProgressBar key={c.id} value={c.progress} label={`${c.name} study path`} />)}</div>
        </Panel>
      </div>
    </div>
  );
}
