import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/components/auth/AuthProvider";
import { credentialsSchema, signupSchema, safeDestination } from "@/lib/auth/validation";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({ redirect: safeDestination(search["redirect"]) }),
  head: () => pageHead("Sign in", "Sign in or create your AuditVerse AI learning account."),
  component: AuthPage,
});

function AuthPage() {
  const { user } = useAccount();
  const navigate = useNavigate();
  const { redirect: destination } = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => { if (user) void navigate({ to: destination, replace: true }); }, [user, destination, navigate]);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(""); setNotice("");
    const parsed = mode === "signup" ? signupSchema.safeParse({ email, password, confirmPassword, displayName }) : credentialsSchema.safeParse({ email, password });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Check the form."); return; }
    setBusy(true);
    try {
      if (mode === "signup") {
        const signup = signupSchema.parse({ email, password, confirmPassword, displayName });
        const { data, error: failure } = await supabase.auth.signUp({
          email: signup.email, password: signup.password,
          options: { emailRedirectTo: window.location.origin, data: { display_name: signup.displayName } },
        });
        if (failure) throw failure;
        setPassword(""); setConfirmPassword("");
        if (!data.session) setNotice("Check your email to confirm your account, then sign in. If you already have an account, sign in instead.");
      } else {
        const { error: failure } = await supabase.auth.signInWithPassword(parsed.data);
        if (failure) throw failure;
        const { data, error: verificationError } = await supabase.auth.getUser();
        if (verificationError || !data.user) throw new Error("Unable to verify your account. Please try again.");
        await navigate({ to: destination, replace: true });
      }
    } catch (failure) {
      const code = failure && typeof failure === "object" && "code" in failure ? failure.code : "";
      setError(code === "invalid_credentials" ? "Email or password is incorrect." : code === "email_not_confirmed" ? "Confirm your email before signing in." : code === "over_email_send_rate_limit" || code === "over_request_rate_limit" ? "Too many requests. Please wait before trying again." : failure instanceof Error ? failure.message : "Unable to continue. Please try again.");
    } finally { setBusy(false); }
  }
  const inputClass = "h-11 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
  return <div className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
    <div className="w-full max-w-sm">
      <ShieldCheck className="mb-5 h-10 w-10 text-cyan" />
      <h1 className="text-3xl font-semibold">AuditVerse AI</h1>
      <h2 className="mb-6 mt-3 text-lg text-muted-foreground">{mode === "signin" ? "Sign in to your account" : "Create your account"}</h2>
      <form onSubmit={submit} className="space-y-4">
        {mode === "signup" && <div><label htmlFor="display-name" className="mb-1.5 block text-sm font-medium">Display name</label><input id="display-name" autoComplete="nickname" className={inputClass} value={displayName} onChange={(e) => setDisplayName(e.target.value)} required maxLength={100} disabled={busy} /></div>}
        <div><label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label><input id="email" type="email" autoComplete="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={255} disabled={busy} /></div>
        <div><label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label><input id="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} required maxLength={128} disabled={busy} /></div>
        {mode === "signup" && <div><label htmlFor="confirm-password" className="mb-1.5 block text-sm font-medium">Confirm password</label><input id="confirm-password" type="password" autoComplete="new-password" className={inputClass} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required maxLength={128} disabled={busy} /></div>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="text-sm text-accent-foreground">{notice}</p>}
        <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="animate-spin" />}{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</Button>
      </form>
      <Button variant="link" disabled={busy} className="mt-4 px-0" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); setNotice(""); setPassword(""); setConfirmPassword(""); }}>{mode === "signin" ? "Create an account" : "Already have an account? Sign in"}</Button>
    </div>
  </div>;
}