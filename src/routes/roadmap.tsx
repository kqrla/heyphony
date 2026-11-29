import { createFileRoute } from "@tanstack/react-router";
import {
  BigHeading,
  BriefNote,
  DocBox,
  MetaRow,
  Prose,
  StripLabel,
} from "../components/prixy/document-parts";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "roadmap | where heyphony goes next" },
      {
        name: "description",
        content:
           "Heyphony's roadmap: carrier verification, on-call tools, agent framework integrations, and plugins for Codex and Claude Code.",
      },
      { property: "og:title", content: "roadmap | where heyphony goes next" },
      {
        property: "og:description",
        content: "ordered by implementation evidence and operational proof, not fictional release dates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RoadmapPage,
});

const stages = [
  {
    status: "now",
    title: "make the baseline legible",
    items: [
      "number setup and sms intake",
      "a deduplicated local inbox, read marks, and threads",
      "call history and voicemail import",
      "cli access and a local browser interface",
    ],
  },
  {
    status: "available / through clawtel",
    title: "omnichannel and meetings",
    items: [
      "omni and meetings already work through clawtel",
      "a working delivery surface, distinct from the standalone heyphony branches",
    ],
  },
  {
    status: "prove",
    title: "real carrier deliveries",
    items: [
      "exercise each provider model with real accounts",
      "verify actual sms delivery, voice registration, and media",
      "adapter presence alone does not close this stage",
    ],
  },
  {
    status: "integrate",
    title: "the mcp tool surface",
    items: [
      "structured tools and the javascript sdk",
      "allow and lookup integration, calling code, and the live timeline",
      "repeatable end-to-end checks across the broadest branch's surface",
    ],
  },
  {
    status: "on-call",
    title: "tool calling and query making",
    items: [
      "call tools and make queries while the conversation is live",
      "look something up, read a record, or check a thread",
      "bring the result back into the same call without ending it",
    ],
  },
  {
    status: "planned / integrations",
    title: "agent frameworks",
    items: [
      "integrate with agent frameworks like vercel adk and google adk",
      "make heyphony's communication tools available inside framework-based agents",
    ],
  },
  {
    status: "planned / plugins",
    title: "codex, claude code, and more",
    items: [
      "plugins for codex and claude code",
      "bring the phone-number workflow into coding-agent environments",
    ],
  },
  {
    status: "harden",
    title: "deployment and data boundaries",
    items: [
      "tls, provider authentication, and restrictive file permissions",
      "retention, rate limits, service management, and safe remote access",
      "keep each branch's gates explicit rather than generalizing them to every branch",
    ],
  },
  {
    status: "extend",
    title: "calling and device control",
    items: [
      "move beyond local audio and simulated ring proofs",
      "real registered calls and reliable handoffs",
      "clearly bounded android or ios support",
    ],
  },
];

function RoadmapPage() {
  return (
    <div>
      <MetaRow
        fields={[
          { label: "document", value: "roadmap" },
          { label: "type", value: "evidence sequence" },
          { label: "issue", value: "006" },
          { label: "status", value: "no invented dates" },
        ]}
      />

      <BriefNote>
        ordered by confidence and proof, not by date. branch names show where the current work lives.
      </BriefNote>

      <StripLabel>roadmap</StripLabel>
      <BigHeading>
        first receive.
        <br />
        then prove.
      </BigHeading>

      <DocBox label="intent">
        <Prose>
          <p>
            the goal is not to make every channel look finished. it is to make one ordinary phone
            number dependable, inspectable, and useful to an agent before widening the surface.
          </p>
        </Prose>
      </DocBox>

      <section aria-label="roadmap timeline" className="px-6 py-10 sm:px-12 sm:py-14">
        <ol className="mx-auto max-w-2xl">
          {stages.map((stage, index) => (
            <li key={stage.title} className="relative border-l border-dashed border-primary/35 pb-10 pl-7 last:border-l-transparent last:pb-0 sm:pl-9">
              <span aria-hidden="true" className={`absolute -left-1.5 top-1 size-3 rounded-full border-2 border-primary ${index < 2 ? "bg-primary" : "bg-background"}`} />
              <p className="mb-2 text-[10px] text-muted-foreground">
                {String(index + 1).padStart(2, "0")} · {stage.status}
              </p>
              <h2 className="mb-3 text-lg font-medium leading-snug text-primary sm:text-xl">{stage.title}</h2>
              <ul className="space-y-2 text-xs leading-relaxed text-foreground">
                {stage.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-primary">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
