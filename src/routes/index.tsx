import { createFileRoute } from "@tanstack/react-router";
import { Workbench } from "@/components/lexforge/Workbench";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LexForge AI — Legal-Engineering Workbench" },
      { name: "description", content: "Analyze product features against global regulations, prove statutory conflicts and draft compliant architectures." },
      { property: "og:title", content: "LexForge AI — Legal-Engineering Workbench" },
      { property: "og:description", content: "Multi-agent compliance engineering: conflict matrix, locked statutory rights and verified specs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Workbench />;
}
