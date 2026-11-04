import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthPage } from "@/routes/auth";
import { AuthProvider, useAccount } from "@/components/auth/AuthProvider";
import { resetPasswordSchema } from "@/lib/auth/validation";

const mocks = vi.hoisted(() => ({
  search: { redirect: "/", mode: undefined as string | undefined },
  account: { user: null as { id: string } | null, loading: false, recovery: false },
  navigate: vi.fn(), invalidate: vi.fn(), reset: vi.fn(), update: vi.fn(), getUser: vi.fn(), signOut: vi.fn(), signIn: vi.fn(), subscribe: vi.fn(),
  callback: undefined as undefined | ((event: string, session: { user: { id: string } } | null) => void),
}));
vi.mock("@tanstack/react-router", () => {
  const router = { navigate: mocks.navigate, invalidate: mocks.invalidate };
  return {
  createFileRoute: () => (options: object) => ({ ...options, useSearch: () => mocks.search }),
  useNavigate: () => mocks.navigate,
  useRouter: () => router,
  };
});
vi.mock("@/components/auth/AuthProvider", async (original) => {
  const actual = await original<typeof import("@/components/auth/AuthProvider")>();
  return { ...actual, useAccount: vi.fn(() => mocks.account) };
});
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: {
  resetPasswordForEmail: mocks.reset, updateUser: mocks.update, getUser: mocks.getUser,
  signOut: mocks.signOut, signInWithPassword: mocks.signIn, onAuthStateChange: mocks.subscribe,
} } }));

function showPage() {
  return render(<QueryClientProvider client={new QueryClient()}><AuthPage /></QueryClientProvider>);
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.search = { redirect: "/", mode: undefined };
  mocks.account = { user: null, loading: false, recovery: false };
  mocks.reset.mockResolvedValue({ error: null });
  mocks.update.mockResolvedValue({ error: null });
  mocks.getUser.mockResolvedValue({ data: { user: { id: "existing-user" } }, error: null });
  mocks.signOut.mockResolvedValue({ error: null });
  mocks.signIn.mockResolvedValue({ error: null });
  mocks.subscribe.mockImplementation((callback) => { mocks.callback = callback; return { data: { subscription: { unsubscribe: vi.fn() } } }; });
  mocks.navigate.mockResolvedValue(undefined);
});
afterEach(cleanup);

describe("Password recovery submission rules", () => {
  it("uses the existing auth client and the requested same-origin recovery URL", async () => {
    showPage();
    fireEvent.click(screen.getByRole("button", { name: "Forgot Password?" }));
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "learner@example.test" } });
    fireEvent.click(screen.getByRole("button", { name: "Send reset email" }));
    await waitFor(() => expect(mocks.reset).toHaveBeenCalledWith("learner@example.test", { redirectTo: `${window.location.origin}/auth?mode=update-password` }));
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("rejects a URL-only recovery claim without a recovery session", () => {
    mocks.search.mode = "update-password";
    showPage();
    expect(screen.queryByLabelText("New password")).not.toBeInTheDocument();
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("does not let an ordinary signed-in session reset a password", () => {
    mocks.search.mode = "update-password";
    mocks.account.user = { id: "existing-user" };
    showPage();
    expect(screen.queryByLabelText("New password")).not.toBeInTheDocument();
    expect(mocks.navigate).not.toHaveBeenCalled();
  });
  it("requires at least eight characters", () => {
    expect(resetPasswordSchema.safeParse({ password: "1234567", confirmPassword: "1234567" }).success).toBe(false);
    expect(resetPasswordSchema.safeParse({ password: "12345678", confirmPassword: "12345678" }).success).toBe(true);
  });
  it("requires the confirmation to match", () => {
    expect(resetPasswordSchema.safeParse({ password: "Recovery-pass-123", confirmPassword: "different-pass-123" }).success).toBe(false);
  });
  it("limits the new password to 128 characters", () => {
    const password = "a".repeat(129);
    expect(resetPasswordSchema.safeParse({ password, confirmPassword: password }).success).toBe(false);
  });
  it("revalidates the recovery user, changes only the password, then signs out", async () => {
    mocks.search.mode = "update-password";
    mocks.account = { user: { id: "existing-user" }, loading: false, recovery: true };
    showPage();
    expect(mocks.navigate).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("New password"), { target: { value: "Recovery-pass-123" } });
    fireEvent.change(screen.getByLabelText("Confirm new password"), { target: { value: "Recovery-pass-123" } });
    fireEvent.click(screen.getByRole("button", { name: "Save new password" }));
    await waitFor(() => expect(mocks.signOut).toHaveBeenCalled());
    expect(mocks.getUser).toHaveBeenCalled();
    expect(mocks.update).toHaveBeenCalledWith({ password: "Recovery-pass-123" });
    expect(mocks.getUser.mock.invocationCallOrder[0]).toBeLessThan(mocks.update.mock.invocationCallOrder[0] ?? 0);
    expect(mocks.update.mock.invocationCallOrder[0]).toBeLessThan(mocks.signOut.mock.invocationCallOrder[0] ?? 0);
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledWith({ to: "/auth", search: { redirect: "/" }, replace: true }));
  });
  it("refuses to save when the recovery session expires", async () => {
    mocks.search.mode = "update-password";
    mocks.account = { user: { id: "existing-user" }, loading: false, recovery: true };
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: new Error("expired") });
    showPage();
    fireEvent.change(screen.getByLabelText("New password"), { target: { value: "Recovery-pass-123" } });
    fireEvent.change(screen.getByLabelText("Confirm new password"), { target: { value: "Recovery-pass-123" } });
    fireEvent.click(screen.getByRole("button", { name: "Save new password" }));
    await waitFor(() => expect(mocks.getUser).toHaveBeenCalled());
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("refuses to save if the signed-in identity changed", async () => {
    mocks.search.mode = "update-password";
    mocks.account = { user: { id: "existing-user" }, loading: false, recovery: true };
    mocks.getUser.mockResolvedValue({ data: { user: { id: "other-user" } }, error: null });
    showPage();
    fireEvent.change(screen.getByLabelText("New password"), { target: { value: "Recovery-pass-123" } });
    fireEvent.change(screen.getByLabelText("Confirm new password"), { target: { value: "Recovery-pass-123" } });
    fireEvent.click(screen.getByRole("button", { name: "Save new password" }));
    await waitFor(() => expect(mocks.getUser).toHaveBeenCalled());
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("preserves sign-in with the new password and the existing dashboard destination", async () => {
    showPage();
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "learner@example.test" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "Recovery-pass-123" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledWith({ to: "/", replace: true }));
    expect(mocks.signIn).toHaveBeenCalledWith({ email: "learner@example.test", password: "Recovery-pass-123" });
  });
});

describe("Single auth subscriber recovery validation", () => {
  it("only unlocks recovery after PASSWORD_RECOVERY and auth-server user validation", async () => {
    const actual = await vi.importActual<typeof import("@/components/auth/AuthProvider")>("@/components/auth/AuthProvider");
    function State() { const account = actual.useAccount(); return <output>{JSON.stringify({ recovery: account.recovery, user: account.user?.id })}</output>; }
    render(<QueryClientProvider client={new QueryClient()}><AuthProvider><State /></AuthProvider></QueryClientProvider>);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent('"recovery":false'));
    act(() => mocks.callback?.("PASSWORD_RECOVERY", { user: { id: "existing-user" } }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent('"recovery":true'));
    expect(mocks.getUser).toHaveBeenCalledTimes(2);
  });
});