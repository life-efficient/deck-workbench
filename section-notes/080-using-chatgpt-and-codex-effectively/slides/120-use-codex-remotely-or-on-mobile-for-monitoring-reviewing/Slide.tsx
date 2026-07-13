import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Use Codex remotely or on mobile for monitoring, reviewing,…",
  "bullets": [
    "Use Codex remotely or on mobile for monitoring, reviewing, and continuing work away from the main machine"
  ],
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
