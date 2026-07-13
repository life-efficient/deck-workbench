import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Ask for missing information, explicit assumptions, alternatives, critique, revision,…",
  "bullets": [
    "Ask for missing information, explicit assumptions, alternatives, critique, revision, sources, and date checks"
  ],
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
