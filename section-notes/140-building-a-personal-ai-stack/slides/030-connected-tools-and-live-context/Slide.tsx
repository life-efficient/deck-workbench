import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Connected tools and live context",
  "bullets": [
    "Connect the files, browsers, calendars, email, documents, spreadsheets, databases, repositories, task systems, and other applications used in real work.",
    "Give the least access required and understand where data travels, who stores it, how long it is retained, what the agent may do, and what requires approval.",
    "Prefer live retrieval for changing facts rather than storing stale copies as permanent truth."
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
