import type { LucideIcon } from "lucide-react";
import { IconTile, NotYetNotice, PageHeader, Panel, Tag } from "@/components/kit";

export function FutureWorkspace({ eyebrow, title, description, notice, features, icon }: {
  eyebrow: string; title: string; description: string; notice: string; icon: LucideIcon;
  features: { title: string; text: string }[];
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} actions={<Tag tone="cyan">Coming soon</Tag>} />
      <div className="mb-6"><NotYetNotice>{notice}</NotYetNotice></div>
      <div className="mb-6 grid place-items-center rounded-xl border-2 border-dashed bg-card p-10 text-center opacity-80">
        <IconTile icon={icon} className="h-14 w-14" />
        <p className="mt-4 font-medium">Workspace not yet available</p>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">This area is a preview of what's planned. Nothing here is uploaded, stored or processed.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((f) => <Panel key={f.title}><h3 className="font-semibold">{f.title}</h3><p className="mt-2 text-sm text-muted-foreground">{f.text}</p></Panel>)}
      </div>
    </>
  );
}
