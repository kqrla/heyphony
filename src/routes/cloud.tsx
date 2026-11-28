import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageSquare, Phone, PhoneCall, Server } from "lucide-react";
import {
  BigHeading,
  BriefNote,
  CellGrid,
  DocBox,
  MetaRow,
  NumberedList,
  Prose,
  PullQuote,
  StripLabel,
  Tag,
} from "@/components/prixy/document-parts";

export const Route = createFileRoute("/cloud")({
  head: () => ({
    meta: [
      { title: "cloud | heyphony hosted phone offerings" },
      {
        name: "description",
        content:
          "Heyphony Cloud: a phone number your agent keeps, or that number paired with a persistent cloud mobile VM from spawnables — with multi-channel and concurrent context sharing on one number.",
      },
      { property: "og:title", content: "cloud | heyphony hosted phone offerings" },
      {
        property: "og:description",
        content:
          "Phone numbers only, or a phone number plus a persistent cloud phone. One number carries calls, texts, and shared live context.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CloudPage,
});

const offerings = [
  {
    marker: "offering 01",
    title: "phone numbers only",
    description:
      "a dedicated phone number your agent keeps and uses across services and platforms, without any device to run yourself.",
    icon: <Phone size={18} />,
  },
  {
    marker: "offering 02",
    title: "phone number + persistent cloud phone",
    description:
      "the number comes with a persistent cloud phone: a cloud mobile vm from spawnables, not an emulator, that a vision model can use like an actual phone through adb.",
    icon: <Server size={18} />,
  },
];

const cloudPhone = [
  {
    title: "a cloud mobile vm, not an emulator",
    description:
      "the device behind the number is a real mobile machine image running on cloud infrastructure, so apps, phone state, and permissions behave the way they do on a handset.",
  },
  {
    title: "driven by a vision model through adb",
    description:
      "a vision model looks at the screen and acts through adb — tapping, typing, scrolling, opening an app — the same way a person would use an actual phone.",
  },
  {
    title: "persistent, so identity accumulates",
    description:
      "the machine stays: logins, files, and app state carry across tasks instead of being wiped when a session ends.",
  },
];

const contextSharing = [
  {
    title: "the call is open",
    description:
      "a voice conversation is live on the number, and the agent is holding that conversation as its current context.",
  },
  {
    title: "you text the image to the agent",
    description:
      '"yeah, i just texted you the image to your messages." a text or image arrives on the agent’s number while you are still talking.',
  },
  {
    title: "the agent checks it now",
    description:
      "the agent reads the message from the live timeline and can fetch the image for its vision capability to inspect, without waiting for the call to finish.",
  },
  {
    title: "the agent follows up in the call",
    description:
      '"yeah, i can see that now — ah, that’s the part you mean." the connected speaking agent answers using what it sees, instead of making you describe it out loud.',
  },
];

function CloudPage() {
  return (
    <div>
      <MetaRow
        fields={[
          { label: "document", value: "cloud" },
          { label: "type", value: "hosted offerings" },
          { label: "issue", value: "007" },
          { label: "status", value: "in development" },
        ]}
      />

      <BriefNote>
        heyphony cloud carries the same idea as the toolkit — one number an agent keeps — on
        infrastructure you do not have to run yourself: a number on its own, or a number paired with a
        persistent cloud phone.
      </BriefNote>

      <StripLabel>heyphony cloud</StripLabel>
      <BigHeading>cloud</BigHeading>

      <StripLabel>the two offerings</StripLabel>
      <CellGrid columns={2} items={offerings} />

      <DocBox label="what the persistent cloud phone is">
        <Prose>
          <p>
            the second offering hands the agent a device as well as a number. that device is a cloud
            mobile vm from spawnables — a real mobile machine, not an emulator — reached over adb so a
            vision model can use it the way a person uses a phone: look at the screen, tap, type,
            scroll, open the app that has no api.
          </p>
        </Prose>
        <div className="mt-4">
          <CellGrid columns={3} items={cloudPhone} />
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          the cloud phone side is built on spawnables, the fixed-machine control plane behind it.
        </p>
        <a
          href="https://github.com/tinkrland/spawnables"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block border-b border-primary text-[10px] uppercase tracking-[0.12em] text-primary"
        >
          spawnables on github
        </a>
      </DocBox>

      <DocBox label="one number, every channel">
        <Prose>
          <p>
            multi-channel here is not a queue of separate inboxes. calls, texts, voicemail, and the
            apps running on the cloud phone all arrive keyed on the same number, so the agent is
            maintaining one relationship rather than several disconnected ones.
          </p>
        </Prose>
        <div className="mt-4 flex flex-wrap gap-2">
          <Tag>
            <span className="inline-flex items-center gap-1.5">
              <PhoneCall size={13} aria-hidden="true" />
              call
            </span>
          </Tag>
          <Tag>
            <span className="inline-flex items-center gap-1.5">
              <MessageSquare size={13} aria-hidden="true" />
              sms
            </span>
          </Tag>
          <Tag>voicemail</Tag>
          <Tag>cloud phone apps</Tag>
        </div>
      </DocBox>

      <DocBox label="concurrent context sharing">
        <Prose>
          <p>
            heyphony supports multi-channel communication on the same phone number, and it also allows
            concurrent context sharing. while you are on a call, send a text or image to the agent’s
            number instead of describing it. the agent can check it in real time and follow up
            verbally in that same call, using the message or image as shared context. heyphony provides
            the live message and media access; the connected agent provides vision and the voice reply.
          </p>
        </Prose>
        <div className="mt-4">
          <NumberedList items={contextSharing} />
        </div>
        <div className="mt-4">
          <PullQuote>the call and the text are the same conversation.</PullQuote>
        </div>
        <div className="mt-4">
          <Link
            to="/capabilities/concurrent"
            className="border-b border-primary text-[10px] uppercase tracking-[0.12em] text-primary"
          >
            the capability sheet behind this
          </Link>
        </div>
      </DocBox>

      <DocBox label="what stays yours">
        <Prose>
          <p>
            the number, the carrier relationship, and the machine behind the cloud phone stay under
            your control. the cloud offerings change where the host runs, not who holds the number or
            who decides what the agent is allowed to send.
          </p>
        </Prose>
      </DocBox>
    </div>
  );
}
