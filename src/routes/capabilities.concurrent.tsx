import { createFileRoute } from "@tanstack/react-router";
import {
  BranchCapabilityPage,
  branchHead,
  type BranchCapability,
} from "@/components/prixy/branch-capability-page";
import {
  CellGrid,
  DocBox,
  Prose,
} from "@/components/prixy/document-parts";

/*
  the ordered log both rails write to, in the shape the live lane actually emits:
  a sequence number, the rail it came in on, and what a person would call it.
*/
const log = [
  { seq: "01", rail: "call", what: "answered, both ways are open" },
  { seq: "02", rail: "sms", what: "text arrived — sender, body, media" },
  { seq: "03", rail: "call", what: "hung up" },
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
      <DocBox label="the log, in order">
        <Prose>
          <p>
            the scenario is not exotic, it is tuesday: the agent is on a call and the person decides
            explaining is slower than sending the thing. "hold on, i just sent you a screenshot", said
            out loud, mid-sentence. both rails write one ordered log, so that message lands inside the
            call rather than beside it.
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
              <span className="w-14 shrink-0 text-[10px] uppercase tracking-[0.18em] text-primary opacity-60">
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
    "one number holds a call and a text in the same second: both rails write one ordered log, so the agent can see a message sent while it is on the call and answer with it in hand.",
  items: [
    {
      title: "two doors, no queue",
      description:
        "the invite arrives on the sip socket baresip already owns, the text arrives as an http post to the catcher. the catcher is threaded, so a slow carrier cannot hold the door shut while a call is up.",
    },
    {
      title: "one log, with sequence numbers",
      description:
        "every event from either rail lands in one timeline with its own number, so answered, text, hung up is a claim you can check instead of reconstruct from two files.",
    },
    {
      title: "a wait that watches both",
      description:
        "the loop blocks on the log and is woken by whichever rail spoke. polling each rail on a timer is the version that misses the thing said mid-sentence.",
    },
    {
      title: "the window, cut on demand",
      description:
        "the log can be read between two events, which is the literal question an agent asks: what arrived while this call was open.",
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
    "honest scope: the two rails running at once is proven over a fake sip socket and a real local webhook, which is the part that is ours. a registration at a carrier, and a carrier's own mms arriving on a live call, are not proven and are not claimed. the audio stays baresip's — joining the call to a room and turning it into a transcript are not shipped, and the agent answering a text by interrupting itself mid-sentence is not implemented. fetching a picture is not describing it: the reading is the caller's job, and a url behind the account's login answers 401 rather than pretending.",
};

export const Route = createFileRoute("/capabilities/concurrent")({
  head: () => branchHead(page),
  component: CapabilityDetail,
});

function CapabilityDetail() {
  return <BranchCapabilityPage page={page} />;
}
