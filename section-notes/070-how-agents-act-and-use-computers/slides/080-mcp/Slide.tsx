import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "MCP",
  "bullets": [
    "The Model Context Protocol (MCP) is a standard way for AI applications to discover and use external tools and context sources.",
    "An API is an interface offered by a service; MCP standardizes how an AI client connects to and understands agent-facing capabilities, which may themselves wrap one or many APIs.",
    "MCP commonly involves a client, a server, tool discovery, structured definitions, calls, results, authentication, permissions, and sometimes contextual resources or documentation."
  ],
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
