import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type AuthState = { user: User | null; loading: boolean; recovery: boolean };
const AuthContext = createContext<AuthState>({ user: null, loading: true, recovery: false });
export const useAccount = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [state, setState] = useState<AuthState>({ user: null, loading: true, recovery: false });
  useEffect(() => {
    let active = true;
    let revision = 0;
    async function refresh(recoveryUserId?: string) {
      const current = ++revision;
      const { data } = await supabase.auth.getUser();
      if (active && current === revision) setState((previous) => ({
        user: data.user, loading: false,
        recovery: Boolean(data.user && (recoveryUserId ? data.user.id === recoveryUserId : previous.recovery)),
      }));
    }
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        // Only the auth client's verified recovery event can unlock a reset form.
        revision++;
        setState({ user: null, loading: true, recovery: false });
        setTimeout(() => {
          if (active && session?.user.id) void refresh(session.user.id);
        }, 0);
        return;
      }
      if (!["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) return;
      if (event === "SIGNED_OUT") {
        revision++;
        setState({ user: null, loading: false, recovery: false });
        void queryClient.cancelQueries().then(() => queryClient.clear());
        void router.invalidate();
        void router.navigate({ to: "/auth", search: { redirect: "/" }, replace: true });
      } else {
        // Run outside the auth callback to avoid locking the auth client.
        setTimeout(() => {
          if (!active) return;
          void refresh();
          void router.invalidate();
          void queryClient.invalidateQueries();
        }, 0);
      }
    });
    void refresh();
    return () => { active = false; subscription.unsubscribe(); };
  }, [router, queryClient]);
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}