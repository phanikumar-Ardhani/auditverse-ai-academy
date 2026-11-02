import { createFileRoute } from "@tanstack/react-router";
import { FileSearch } from "lucide-react";
import { FutureWorkspace } from "@/components/FutureWorkspace";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/evidence")({
  head: () => pageHead("Evidence Intelligence", "Planned workspace for uploading and analysing audit evidence."),
  component: () => (
    <FutureWorkspace eyebrow="Evidence Intelligence" title="Evidence workspace" icon={FileSearch}
      description="A planned space to upload screenshots, reports and logs and map them to controls."
      notice="File upload, document extraction and AI analysis are not implemented yet."
      features={[
        { title: "Secure upload", text: "Store evidence files with access controls." },
        { title: "Control mapping", text: "Link evidence to controls and frameworks." },
        { title: "AI-assisted review", text: "Summaries and gap detection, reviewed by you." },
      ]} />
  ),
});
