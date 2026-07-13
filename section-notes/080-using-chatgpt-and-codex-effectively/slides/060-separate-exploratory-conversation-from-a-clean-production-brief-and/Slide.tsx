import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Separate exploratory conversation from a clean production brief, and…",
  "bullets": [
    "Separate exploratory conversation from a clean production brief, and move important requirements into durable artifacts when the work becomes long-running"
  ],
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
