import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { FutureWorkspace } from "@/components/FutureWorkspace";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/reports")({
  head: () => pageHead("Reports & Workpapers", "Planned workspace for audit documentation and report generation."),
  component: () => (
    <FutureWorkspace eyebrow="Reports & Workpapers" title="Workpapers & reporting" icon={FileText}
      description="A planned space to document testing and produce audit reports."
      notice="Workpaper storage and report generation are not implemented yet."
      features={[
        { title: "Workpaper templates", text: "Standard test-of-design and operating effectiveness layouts." },
        { title: "Findings register", text: "Track issues, owners and remediation dates." },
        { title: "Report drafts", text: "Assemble findings into a structured report." },
      ]} />
  ),
});
