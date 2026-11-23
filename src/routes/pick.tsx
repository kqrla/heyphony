import { createFileRoute } from "@tanstack/react-router";
import { BigHeading, BriefNote, CellGrid, DocBox, MetaRow, NumberedList, Prose, StripLabel } from "@/components/prixy/document-parts";
import { mobileNumberChoices, serviceChoices } from "@/lib/heyphony-offerings";

export const Route = createFileRoute("/pick")({
  head: () => ({ meta: [
    { title: "pick | heyphony numbers and service onboarding" },
    { name: "description", content: "Choose a Heyphony number for the services your agent needs: built-in Signal onboarding, WhatsApp mobile-range signup, and country-specific number guidance." },
    { property: "og:title", content: "pick | heyphony numbers and service onboarding" },
    { property: "og:description", content: "Signal has a direct onramp. WhatsApp needs the right number class, not just a working SIP line." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PickPage,
});

function PickPage() {
  return <div>
    <MetaRow fields={[{ label: "document", value: "pick" }, { label: "type", value: "number selection" }, { label: "status", value: "available in alpha" }]} />
    <BriefNote>pick the services first, then the number. being able to receive a call or text is not the same as being eligible to register an account.</BriefNote>
    <StripLabel>heyphony / pick</StripLabel>
    <BigHeading>pick the<br />right number.</BigHeading>
    <StripLabel>what the number unlocks</StripLabel>
    <CellGrid items={serviceChoices} />
    <DocBox label="signal / one account, two devices">
      <NumberedList items={[
        { title: "phone-signup / the default", description: "a persistent android phone holds the account. heyphony catches the verification text; complete signup on the phone, then link a desktop as a secondary device." },
        { title: "link-desktop / an account already exists", description: "heyphony get signal --path link-desktop prepares the desktop-linking path. one qr scan from the existing phone; no new number or second account." },
        { title: "register-number / the weaker path", description: "direct did registration is documented, but can meet a captcha or be refused. signal is less restrictive about voip than whatsapp, not universally accepting." },
      ]} />
    </DocBox>
    <StripLabel>whatsapp / mobile-range choices</StripLabel>
    <CellGrid items={mobileNumberChoices} />
    <DocBox label="two numbers, two different jobs">
      <CellGrid columns={2} items={[
        { title: "the line / calling and texting", description: "a compatible sip did registers on your host, rings there, and routes its texts into heyphony. choose a provider and number that support the channels you need." },
        { title: "the signup number / account verification", description: "a web-hosted number such as fanytel receives verification codes in its own app. it is not a sip endpoint and cannot replace a line registered in linphone or baresip." },
      ]} />
    </DocBox>
    <DocBox label="check before buying">
      <Prose><p>a generic us or canadian +1 cloud did is the wrong class for the whatsapp signup path documented here. check the actual mobile range, sms capability, provider inventory, and service rules before spending. acceptance can change: these are the repository’s documented choices, not a promise that any number will pass verification.</p><p>heyphony prepares the onramp; it does not bypass account checks, solve captchas, or create a second account just to attach a desktop.</p></Prose>
    </DocBox>
    <div className="flex flex-wrap gap-4 border-x border-b border-primary px-4 py-4">
      <a className="text-xs text-primary underline underline-offset-4" href="https://github.com/tinkrland/heyphony/blob/main/theidea/onramp.md" target="_blank" rel="noopener noreferrer">signal onboarding source</a>
      <a className="text-xs text-primary underline underline-offset-4" href="https://github.com/tinkrland/heyphony/blob/main/theidea/locale.md" target="_blank" rel="noopener noreferrer">number selection source</a>
      <a className="text-xs text-primary underline underline-offset-4" href="https://github.com/tinkrland/heyphony/blob/omni/whatsapp/readme.md" target="_blank" rel="noopener noreferrer">whatsapp setup source</a>
    </div>
  </div>;
}