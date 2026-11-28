import { createFileRoute } from "@tanstack/react-router";
import {
  BigHeading,
  BriefNote,
  CellGrid,
  DocBox,
  MetaRow,
  Prose,
  PullQuote,
  StripLabel,
} from "@/components/prixy/document-parts";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "compare | heyphony against call-heavy and text-first options" },
      {
        name: "description",
        content:
          "How Heyphony compares with voice-only, call-heavy platforms like Vapi and text-first services like getdial.ai.",
      },
      {
        property: "og:title",
        content: "compare | heyphony against call-heavy and text-first options",
      },
      {
        property: "og:description",
        content:
          "Two lanes of agent telephony: voice-only call-heavy platforms and text-first number services — and where a kept number differs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ComparePage,
});

const voiceOnly = [
  {
    title: "built for the call",
    description:
      "the whole pipeline is shaped for one channel: speech-to-text, a model, text-to-speech, and telephony handled by the platform at call volume.",
  },
  {
    title: "priced by the minute",
    description:
      "the unit of the product is call minutes; plans gate concurrency and how many numbers the account can hold.",
  },
  {
    title: "voice is the product",
    description:
      "the number exists to carry calls. messaging channels, if present at all, sit at the edge of the offering rather than its center.",
  },
];

const textFirst = [
  {
    title: "built for the text",
    description:
      "send and receive messages from a provisioned number; delivery state and one-time codes arriving by sms are first-class operations.",
  },
  {
    title: "the number is an api resource",
    description:
      "provisioned in seconds through an api, mcp server, cli or sdk, and held on the vendor's account — the identity lives in their event stream.",
  },
  {
    title: "messaging is the product",
    description:
      "the number exists to move texts across services; voice is an add-on bolted onto a messaging core, not the other way around.",
  },
];

function ComparePage() {
  return (
    <div>
      <MetaRow
        fields={[
          { label: "document", value: "compare" },
          { label: "status", value: "first pass" },
        ]}
      />

      <BriefNote>
        the two lanes heyphony is most often compared against: voice-only, call-heavy platforms and
        text-first number services. both give an agent a phone number; what differs is which channel
        the number was built to carry.
      </BriefNote>

      <StripLabel>heyphony / compare</StripLabel>
      <BigHeading>compare.</BigHeading>

      <DocBox label="voice-only / call-heavy">
        <Prose>
          <p>
            this lane is built to run voice conversations at volume. vapi is the clearest example: a
            developer platform for voice agents that make and receive phone calls, with the
            transcription, model, and speech infrastructure handled for you and the account priced by
            the minute. retell sits in the same lane. the product is the call — the number is whatever
            the platform issues to carry it.
          </p>
        </Prose>
        <div className="mt-4">
          <CellGrid items={voiceOnly} />
        </div>
      </DocBox>

      <DocBox label="text-only / messaging-first">
        <Prose>
          <p>
            the other end gives an agent a number for messaging. dial (getdial.ai) provisions a real
            number through an api, mcp server, cli or sdk and leads with sms and whatsapp — sending
            texts, receiving one-time codes, and running two-way conversations in 180+ countries, with
            whatsapp itself allowlist-gated. voice calling exists here too, but as a feature attached
            to a messaging identity rather than the thing the number was made for.
          </p>
        </Prose>
        <div className="mt-4">
          <CellGrid items={textFirst} />
        </div>
      </DocBox>

      <DocBox label="where heyphony sits">
        <Prose>
          <p>
            both lanes are telecom shaped for a single job: the call, or the text. heyphony keeps the
            number itself — carrier-side and yours — and puts every channel on one agent-readable
            timeline, so the call and the text arrive as the same conversation.
          </p>
        </Prose>
        <div className="mt-4">
          <PullQuote>a number you keep, not a minute you buy.</PullQuote>
        </div>
      </DocBox>
    </div>
  );
}
