import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Apps, connectors, and plugins",
  "bullets": [
    "An app or connector gives the agent authorized access to an external service or data source such as email, calendar, cloud storage, documents, spreadsheets, databases, repositories, or messaging.",
    "A plugin is a packaged extension that may bundle skills, tools, MCP configuration, apps, connectors, hooks, scripts, reference material, templates, or assets."
  ],
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
