import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reset-password")({
  head: () => pageHead("Password recovery", "Securely reset your AuditVerse AI account password."),
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/auth", search: { mode: "update-password", redirect: "/" }, hash: location.hash, replace: true });
  },
});