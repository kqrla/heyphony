import { createFileRoute } from "@tanstack/react-router";
import { BigHeading, BriefNote, MetaRow, StripLabel } from "@/components/prixy/document-parts";

export const Route = createFileRoute("/compare")({
  head: () => ({ meta: [
    { title: "compare | heyphony comparison preview" },
    { name: "description", content: "The reserved home for Heyphony comparisons. Comparison content has not been published yet." },
    { property: "og:title", content: "compare | heyphony comparison preview" },
    { property: "og:description", content: "Heyphony comparison content is not yet published." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ComparePage,
});

function ComparePage() {
  return <div>
    <MetaRow fields={[{ label: "document", value: "compare" }, { label: "status", value: "not yet published" }]} />
    <BriefNote>comparison content has not been published yet.</BriefNote>
    <StripLabel>heyphony / compare</StripLabel>
    <BigHeading>compare.</BigHeading>
  </div>;
}