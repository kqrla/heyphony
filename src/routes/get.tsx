import { createFileRoute } from "@tanstack/react-router";
import { Braces, Cable, Github, Package, Terminal } from "lucide-react";
import { BigHeading, BriefNote, CellGrid, DocBox, MetaRow, Prose, StripLabel } from "@/components/prixy/document-parts";

export const Route = createFileRoute("/get")({
  head: () => ({ meta: [
    { title: "get | heyphony API, MCP and packages" },
    { name: "description", content: "Get Heyphony through its HTTP surfaces, local MCP server, npm JavaScript library, PyPI Python package, or source on GitHub." },
    { property: "og:title", content: "get | heyphony API, MCP and packages" },
    { property: "og:description", content: "Five access paths for the same agent phone toolkit: API, MCP, npm, PyPI, and GitHub." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: GetPage,
});

function GetPage() {
  return <div>
    <MetaRow fields={[{ label: "document", value: "get" }, { label: "type", value: "access paths" }, { label: "status", value: "available in alpha" }]} />
    <BriefNote>the same number, inbox, and permission boundaries — reached from the environment your agent already uses.</BriefNote>
    <StripLabel>get heyphony</StripLabel>
    <BigHeading>get heyphony.</BigHeading>
    <StripLabel>choose your access path</StripLabel>
    <CellGrid items={[
      { title: "api", marker: "http", icon: <Braces size={18} />, description: "connect through the toolkit’s self-hosted http surfaces for inbound provider events and its local inbox interface. these run on your host; this page does not offer a public hosted api endpoint or issue credentials." },
      { title: "mcp", marker: "local agent tools", icon: <Cable size={18} />, description: "the mcp branch exposes a local stdio server through heyphony-mcp. give your agent structured tools for messages, calls, voicemail, lookup, and sender policy; outward actions retain explicit permission gates." },
      { title: "npm library", marker: "javascript / node", icon: <Package size={18} />, description: "install heyphony from npm for the command-line package. the mcp branch also includes a javascript library with run(args) and convenience wrappers around the same python toolkit, rather than a separate telephony engine." },
      { title: "pypi", marker: "python", icon: <Terminal size={18} />, description: "install the heyphony python package from pypi. python is the canonical toolkit, with the heyphony command for setup and the local communication workflow." },
      { title: "github", marker: "source and branches", icon: <Github size={18} />, description: "read the code, self-host from source, or choose a named branch for its capabilities. main and mcp are different delivery surfaces; choose the branch that contains the tools you need." },
    ]} />
    <DocBox label="packages and source">
      <div className="flex flex-wrap gap-5 text-sm">
        <a className="text-primary underline underline-offset-4" href="https://www.npmjs.com/package/heyphony" target="_blank" rel="noopener noreferrer">heyphony on npm</a>
        <a className="text-primary underline underline-offset-4" href="https://pypi.org/project/heyphony/" target="_blank" rel="noopener noreferrer">heyphony on pypi</a>
        <a className="text-primary underline underline-offset-4" href="https://github.com/tinkrland/heyphony" target="_blank" rel="noopener noreferrer">heyphony on github</a>
        <a className="text-primary underline underline-offset-4" href="https://github.com/tinkrland/heyphony/tree/mcp/npm" target="_blank" rel="noopener noreferrer">mcp and javascript library</a>
      </div>
    </DocBox>
    <DocBox label="one toolkit, not five phone services">
      <Prose><p>the packages give your agent access to the toolkit; they do not include a carrier account, a purchased number, or a running phone host. keep the registration and long-lived credentials on the machine that holds the number. check the chosen version and branch before relying on a particular tool.</p></Prose>
    </DocBox>
  </div>;
}