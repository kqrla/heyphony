import { createFileRoute } from "@tanstack/react-router";
import {
  BranchCapabilityPage,
  branchHead,
  type BranchCapability,
} from "@/components/prixy/branch-capability-page";
import {
  CellGrid,
  DocBox,
  NumberedList,
  Prose,
} from "@/components/prixy/document-parts";

/*
  the ordered log both rails write to, in the shape the live lane actually emits:
  a sequence number, the rail it came in on, and what a person would call it.
*/
const log = [
  { seq: "01", rail: "call", what: "answered, both ways are open" },
  { seq: "02", rail: "sms / mms", what: "message arrived — sender, body, image attachment" },
  { seq: "03", rail: "call", what: "hung up" },
];

const conversation = [
  {
    title: "you / still on the call",
    description: '"yeah, i just texted you the image to your messages."',
  },
  {
    title: "agent / checks the message now",
    description: "the agent reads the message that arrived during this call, fetches its image, and inspects it with its vision capability. the call stays open.",
  },
  {
    title: "agent / answers in the same call",
    description: '"yeah, i can see that now — ah, that’s the part you mean." it follows up using what it sees, instead of asking you to describe the image.',
  },
];

const refused = [
  {
    title: "one rail at a time",
    description:
      "the call does not get to finish before the text is looked at. a number carries both because a text never rides sip and a call never rides http.",
  },
  {
    title: "poll two files and guess the order",
    description:
      "separate logs mean an agent answering a text that arrived before it heard the sentence. one log with sequence numbers is the fix.",
  },
  {
    title: "answer the text after the call ends",
    description:
      "waiting until the call is over to notice the message is the failure this lane exists to remove, not a fallback it keeps in reserve.",
  },
];

function TimelineBlock() {
  return (
    <>
      <DocBox label="just text me the image">
        <Prose>
          <p>
            you do not have to describe a screenshot out loud. send it to the agent’s number while
            you are talking, tell the agent you just sent it, and it can check the message in real
            time, look at the image, and follow up verbally without ending the call. this is shared
            context inside a conversation, not just two channels running side by side.
          </p>
        </Prose>
        <div className="mt-4"><NumberedList items={conversation} /></div>
      </DocBox>

      <DocBox label="the log, in order">
        <Prose>
          <p>
            the scenario is not exotic, it is tuesday: the agent is on a call and the person decides
            explaining is slower than sending the thing. both rails write one ordered log, so the
            agent can find that message while the call is still open. this is the plumbing behind
            the spoken exchange above, not a replacement for it.
          </p>
        </Prose>
        <ol className="mt-4 border border-primary">
          {log.map((row, rowIndex) => (
            <li
              key={row.seq}
              className={`flex items-baseline gap-4 px-4 py-3 ${
                rowIndex < log.length - 1 ? "border-b border-primary" : ""
              }`}
            >
              <span className="text-[10px] tracking-[0.18em] text-primary opacity-60">{row.seq}</span>
              <span className="w-20 shrink-0 text-[10px] uppercase tracking-[0.18em] text-primary opacity-60">
                {row.rail}
              </span>
              <span className="text-sm text-foreground">{row.what}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          the order is the whole answer to "i just sent it": the log can be cut to the window between
          two events, so the agent reads what arrived while the call was open instead of reconstructing
          it afterwards. heyphony live --run holds both rails and prints the timeline; heyphony live on
          its own states what the lane is, what it refuses, and what was never proven.
        </p>
      </DocBox>

      <DocBox label="what it refuses">
        <CellGrid columns={3} items={refused} />
      </DocBox>
    </>
  );
}

const page: BranchCapability = {
  name: "concurrent",
  branch: "mcp / src/live",
  status: "implemented / local proof",
  summary:
    'while you are on a call, send the agent a text or image and say “i just texted you the image.” it can check it in real time and follow up in the same call: “yeah, i can see that now.”',
  items: [
    {
      title: "send it instead of describing it",
      description:
        "a screenshot, a photo, an address, or a link can arrive on the agent’s number while you are still talking. the call does not need to end first.",
    },
    {
      title: "check the message during the call",
      description:
        "the live timeline lets the agent read what arrived while this call was open, rather than waiting for a separate inbox review afterwards.",
    },
    {
      title: "look at the image",
      description:
        "heyphony exposes the message’s media and can fetch the attachment. an agent with vision uses that image as context for the conversation.",
    },
    {
      title: "follow up out loud",
      description:
        "the speaking agent brings what it read or saw back into the ongoing call — acknowledging the image, asking about a detail, or answering with it in hand.",
    },
    {
      title: "the picture is reachable",
      description:
        "an mms is a text plus urls on the carrier's own host, so the envelope carries media and one fetch downloads it under an 8 mb cap, named for its content type.",
    },
    {
      title: "one number, not two",
      description:
        "both rails belong to the same did, so a text sent mid-call attaches to the conversation already happening rather than opening a second thread somewhere else.",
    },
  ],
  extra: <TimelineBlock />,
  boundary:
    "heyphony supplies the concurrent call/message timeline and media access; the connected agent supplies vision, reasoning, and the spoken follow-up. it is not a bundled voice-and-vision personality, and checking a message during a call does not require interrupting a sentence. the repository’s local proof exercises both rails together with a fake sip socket and a real local webhook; live carrier registration and carrier mms delivery still need provider-specific verification. media behind a carrier login also needs authorized access.",
};

export const Route = createFileRoute("/capabilities/concurrent")({
  head: () => branchHead(page),
  component: CapabilityDetail,
});

function CapabilityDetail() {
  return <BranchCapabilityPage page={page} />;
}
