import { LayersSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "APIs, MCP, connectors and plugins are different layers",
  "bullets": [
    "Service API",
    "The structured interface offered by software",
    "MCP server",
    "Agent-facing tools and context that may wrap APIs",
    "Connector or app",
    "Authorized access to a user’s service or data",
    "Harness or client",
    "Discovers and invokes the capability"
  ],
  "sectionTitle": "7 · How agents act"
};

const props = {
  "section": "7 · How agents act",
  "title": "APIs, MCP, connectors and plugins are different layers",
  "layers": [
    {
      "title": "Service API",
      "body": "The structured interface offered by software"
    },
    {
      "title": "MCP server",
      "body": "Agent-facing tools and context that may wrap APIs"
    },
    {
      "title": "Connector or app",
      "body": "Authorized access to a user’s service or data"
    },
    {
      "title": "Harness or client",
      "body": "Discovers and invokes the capability"
    },
    {
      "title": "Agent",
      "body": "Chooses when and how to use it"
    }
  ],
  "packageLabel": "A plugin can package several layers"
};

export default function Slide() { return <LayersSlide {...props} />; }
