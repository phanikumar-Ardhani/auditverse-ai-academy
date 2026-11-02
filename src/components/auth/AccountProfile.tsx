import { useEffect, useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Save } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "./AuthProvider";
import { Button } from "@/components/ui/button";
import { Panel, Tag } from "@/components/kit";
import { profileSchema } from "@/lib/auth/validation";
import { updateProfile } from "@/lib/auth/profile.functions";

export function AccountProfile() {
  const { user } = useAccount();
  const queryClient = useQueryClient();
  const saveProfile = useServerFn(updateProfile);
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const account = useQuery({
    queryKey: ["account", user?.id], enabled: !!user,
    queryFn: async () => {
      if (!user) throw new Error("Sign in to view your account.");
      const [profile, roles] = await Promise.all([
        supabase.from("profiles").select("id,display_name,avatar_url").eq("id", user.id).single(),
        supabase.from("user_roles").select("role").eq("user_id", user.id),
      ]);
      if (profile.error || roles.error) throw new Error("Your account could not be loaded. Please try again.");
      return { profile: profile.data, roles: roles.data };
    },
  });
  useEffect(() => {
    if (account.data) setDisplayName(account.data.profile.display_name || String(user?.user_metadata["display_name"] ?? ""));
  }, [account.data, user]);
  async function save(event: FormEvent) {
    event.preventDefault(); setMessage("");
    const parsed = profileSchema.safeParse({ displayName });
    if (!parsed.success) { setMessage(parsed.error.issues[0]?.message ?? "Check your display name."); return; }
    setBusy(true);
    try {
      await saveProfile({ data: parsed.data });
      await queryClient.invalidateQueries({ queryKey: ["account", user?.id] });
      setMessage("Profile saved.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Your profile could not be saved."); }
    finally { setBusy(false); }
  }
  return <Panel title="Your account" className="mb-6">
    {account.isPending ? <p role="status">Loading account…</p> : account.error ? <div role="alert"><p>{account.error.message}</p><Button variant="outline" onClick={() => void account.refetch()}>Try again</Button></div> :
      <form onSubmit={save} className="max-w-lg space-y-4">
        <p className="break-all text-sm text-muted-foreground">{user?.email}</p>
        <div className="flex flex-wrap gap-2">{account.data?.roles.map(({ role }) => <Tag key={role} tone="outline">{role}</Tag>)}</div>
        <label className="block text-sm font-medium" htmlFor="profile-name">Display name</label>
        <input id="profile-name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={100} required className="h-11 w-full rounded-md border bg-background px-3" />
        {message && <p role="status" className="text-sm">{message}</p>}
        <Button type="submit" disabled={busy}>{busy ? <Loader2 className="animate-spin" /> : <Save />}Save profile</Button>
      </form>}
  </Panel>;
}