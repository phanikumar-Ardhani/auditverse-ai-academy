import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/components/auth/AuthProvider";
import { credentialsSchema, signupSchema, safeDestination, recoveryEmailSchema, resetPasswordSchema } from "@/lib/auth/validation";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { redirect: string; mode?: "update-password" } => ({ redirect: safeDestination(search["redirect"]), ...(search["mode"] === "update-password" ? { mode: "update-password" as const } : {}) }),
  head: ({ matches }) => matches.at(-1)?.search.mode === "update-password" ? pageHead("Reset password", "Securely reset your AuditVerse AI account password.") : pageHead("Sign in", "Sign in or create your AuditVerse AI learning account."),
  component: AuthPage,
});

export function AuthPage() {
  const { user, loading, recovery } = useAccount();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { redirect: destination, mode: requestedMode } = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const resetting = requestedMode === "update-password";
  const canReset = resetting && recovery && Boolean(user) && !loading;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => { if (user && !resetting && !recovery) void navigate({ to: destination, replace: true }); }, [user, destination, navigate, resetting, recovery]);
  async function recover(event: FormEvent) {
    event.preventDefault(); setError(""); setNotice("");
    const parsed = resetting ? resetPasswordSchema.safeParse({ password, confirmPassword }) : recoveryEmailSchema.safeParse({ email });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Check the form."); return; }
    setBusy(true);
    try {
      if (resetting) {
        if (!canReset) throw new Error("This recovery link is invalid or expired. Request another reset email.");
        const { data, error: verificationError } = await supabase.auth.getUser();
        if (verificationError || !data.user || data.user.id !== user?.id) throw new Error("This recovery link is invalid or expired. Request another reset email.");
        const { error: failure } = await supabase.auth.updateUser({ password });
        if (failure) throw failure;
        await queryClient.cancelQueries(); queryClient.clear();
        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) throw new Error("Your password was updated, but sign-out failed. Please try signing out again.");
        setPassword(""); setConfirmPassword(""); setMode("signin");
        setNotice("Your password has been updated. Sign in with your new password.");
        await navigate({ to: "/auth", search: { redirect: destination }, replace: true });
      } else {
        const { error: failure } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/auth?mode=update-password` });
        if (failure) throw failure;
        setNotice("If an account exists for this email, a password reset link will be sent. Check your inbox and spam folder.");
      }
    } catch (failure) {
      const code = failure && typeof failure === "object" && "code" in failure ? failure.code : "";
      setError(code === "over_email_send_rate_limit" || code === "over_request_rate_limit" ? "Too many requests. Please wait before trying again." : resetting && failure instanceof Error ? failure.message : "Unable to request a reset email right now. Please try again later.");
    } finally { setBusy(false); }
  }
  async function requestAnother() {
    setError(""); setNotice(""); setPassword(""); setConfirmPassword(""); setMode("forgot");
    if (recovery) {
      await queryClient.cancelQueries(); queryClient.clear();
      const { error: failure } = await supabase.auth.signOut();
      if (failure) { setError("Unable to end the recovery session. Please try again."); return; }
    }
    await navigate({ to: "/auth", search: { redirect: destination }, replace: true });
  }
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
      <h2 className="mb-6 mt-3 text-lg text-muted-foreground">{resetting ? "Reset your password" : mode === "forgot" ? "Forgot your password?" : mode === "signin" ? "Sign in to your account" : "Create your account"}</h2>
      {resetting || mode === "forgot" ? <>
        {resetting && !canReset ? <p role="status" className="text-sm text-muted-foreground">{loading ? "Checking your recovery link…" : "This recovery link is invalid or expired. Request another reset email."}</p> : <form onSubmit={recover} className="space-y-4">
          {resetting ? <>
            <div><label htmlFor="new-password" className="mb-1.5 block text-sm font-medium">New password</label><input id="new-password" type="password" autoComplete="new-password" className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} required maxLength={128} disabled={busy} /></div>
            <div><label htmlFor="new-password-confirm" className="mb-1.5 block text-sm font-medium">Confirm new password</label><input id="new-password-confirm" type="password" autoComplete="new-password" className={inputClass} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required maxLength={128} disabled={busy} /></div>
          </> : <div><label htmlFor="recovery-email" className="mb-1.5 block text-sm font-medium">Email</label><input id="recovery-email" type="email" autoComplete="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={255} disabled={busy} /></div>}
          <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="animate-spin" />}{busy ? "Please wait…" : resetting ? "Save new password" : "Send reset email"}</Button>
        </form>}
        {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="mt-4 text-sm text-accent-foreground">{notice}</p>}
        {resetting ? <Button variant="link" className="mt-4 px-0" disabled={busy || loading} onClick={requestAnother}>Request another reset email</Button> : <Button variant="link" className="mt-4 px-0" disabled={busy} onClick={() => { setMode("signin"); setError(""); setNotice(""); }}>Back to sign in</Button>}
      </> : <><form onSubmit={submit} className="space-y-4">
        {mode === "signup" && <div><label htmlFor="display-name" className="mb-1.5 block text-sm font-medium">Display name</label><input id="display-name" autoComplete="nickname" className={inputClass} value={displayName} onChange={(e) => setDisplayName(e.target.value)} required maxLength={100} disabled={busy} /></div>}
        <div><label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label><input id="email" type="email" autoComplete="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={255} disabled={busy} /></div>
        <div><label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label><input id="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} required maxLength={128} disabled={busy} /></div>
        {mode === "signup" && <div><label htmlFor="confirm-password" className="mb-1.5 block text-sm font-medium">Confirm password</label><input id="confirm-password" type="password" autoComplete="new-password" className={inputClass} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required maxLength={128} disabled={busy} /></div>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="text-sm text-accent-foreground">{notice}</p>}
        <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="animate-spin" />}{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</Button>
      </form>
      {mode === "signin" && <Button variant="link" disabled={busy} className="mt-3 px-0" onClick={() => { setMode("forgot"); setError(""); setNotice(""); setPassword(""); }}>Forgot Password?</Button>}
      <Button variant="link" disabled={busy} className="mt-4 block px-0" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); setNotice(""); setPassword(""); setConfirmPassword(""); }}>{mode === "signin" ? "Create an account" : "Already have an account? Sign in"}</Button></>}
    </div>
  </div>;
}