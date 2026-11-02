import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Loader2, LogOut, Menu, ShieldCheck, X } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/components/auth/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { useState, type ReactNode } from "react";
import { navGroups } from "@/config/navigation";
import { cn } from "@/lib/utils";

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const path = useRouterState({ select: (r) => r.location.pathname });
  return (
    <nav aria-label="Main" className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
      {navGroups.map((g) => (
        <div key={g.label}>
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-sidebar-foreground/50">
            {g.label}
          </p>
          <ul className="space-y-1">
            {g.items.map((item) => {
              const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-[inset_3px_0_0_var(--sidebar-primary)]"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                    )}
                  >
                    <item.icon className={cn("h-4 w-4 shrink-0", active && "text-sidebar-primary")} />
                    <span className="flex-1 truncate">{item.title}</span>
                    {item.future && (
                      <span className="rounded bg-sidebar-border px-1.5 py-0.5 text-[10px] uppercase tracking-wide">Soon</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 px-6 py-5">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <ShieldCheck className="h-5 w-5" />
      </span>
      <span className="font-display text-lg font-semibold text-sidebar-accent-foreground">
        AuditVerse <span className="text-sidebar-primary">AI</span>
      </span>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [authError, setAuthError] = useState("");
  const { user } = useAccount();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  async function signOut() {
    setSigningOut(true); setAuthError("");
    try {
      await queryClient.cancelQueries();
      queryClient.clear();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      await navigate({ to: "/auth", search: { redirect: "/" }, replace: true });
    } catch { setAuthError("Sign-out failed. Please try again."); }
    finally { setSigningOut(false); }
  }
  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-sidebar lg:flex">
        <Brand />
        <SidebarNav />
        <p className="border-t border-sidebar-border px-6 py-4 text-xs text-sidebar-foreground/60">
          Prototype build · sample content only
        </p>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-foreground/50" onClick={() => setOpen(false)} />
          <aside className="relative flex h-full w-72 flex-col bg-sidebar">
            <div className="flex items-center justify-between pr-3">
              <Brand />
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-md p-2 text-sidebar-foreground hover:bg-sidebar-accent">
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarNav onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b bg-card/90 px-4 backdrop-blur lg:hidden">
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="rounded-md p-2 hover:bg-muted">
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display font-semibold">AuditVerse <span className="text-cyan">AI</span></span>
        </header>
        {user && <div className="flex flex-wrap items-center justify-end gap-3 border-b px-4 py-2 lg:px-10">
          <Button asChild variant="link" className="max-w-full truncate"><Link to="/settings">{user.email}</Link></Button>
          <Button variant="outline" size="sm" onClick={signOut} disabled={signingOut}>{signingOut ? <Loader2 className="animate-spin" /> : <LogOut />}Sign out</Button>
          {authError && <p role="alert" className="text-sm text-destructive">{authError}</p>}
        </div>}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
