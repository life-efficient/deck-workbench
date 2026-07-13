import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Verify file writes, browser actions, external updates, tests, and…",
  "bullets": [
    "Verify file writes, browser actions, external updates, tests, and final artifacts rather than relying only on completion language"
  ],
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
