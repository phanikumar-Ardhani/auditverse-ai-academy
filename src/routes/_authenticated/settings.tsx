import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { NotYetNotice, PageHeader, Panel, Tag } from "@/components/kit";
import { AccountProfile } from "@/components/auth/AccountProfile";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => pageHead("Settings", "Account preferences and future integrations."),
  component: SettingsPage,
});

const prefs = [
  { id: "reminders", label: "Daily learning reminders" },
  { id: "digest", label: "Weekly progress digest" },
  { id: "compact", label: "Compact course cards" },
];
const integrations = [ "Cloud data sync", "AI assistant", "Framework knowledge graph"];

function SettingsPage() {
  const [on, setOn] = useState<Record<string, boolean>>({ reminders: true });
  return (
    <>
      <PageHeader eyebrow="Settings" title="Preferences" description="Manage how AuditVerse AI works for you." />
      <div className="mb-6"><NotYetNotice>Learning preference switches below are not saved yet — they reset when you reload.</NotYetNotice></div>
      <AccountProfile />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Account preferences">
          <ul className="divide-y">
            {prefs.map((p) => (
              <li key={p.id} className="flex items-center justify-between py-3">
                <label htmlFor={p.id} className="text-sm">{p.label}</label>
                <Switch id={p.id} checked={!!on[p.id]} onCheckedChange={(v) => setOn({ ...on, [p.id]: v })} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Integrations">
          <ul className="divide-y">
            {integrations.map((i) => (
              <li key={i} className="flex items-center justify-between py-3"><span className="text-sm">{i}</span><Tag tone="outline">Not connected</Tag></li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
