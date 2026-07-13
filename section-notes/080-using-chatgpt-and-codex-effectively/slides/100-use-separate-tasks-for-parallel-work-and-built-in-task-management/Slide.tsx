import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Use separate tasks for parallel work and built-in task-management…",
  "bullets": [
    "Use separate tasks for parallel work and built-in task-management capabilities for fan-out"
  ],
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
