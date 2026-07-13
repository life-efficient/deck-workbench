import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Sub-agents",
  "bullets": [
    "Sub-agents are delegated workers inside an orchestrated parent workflow. They handle bounded work and return findings, tests, reviews, summaries, or artifacts for the parent to synthesize"
  ],
  "sectionTitle": "Parallel Work with Sub-agents and Separate Tasks"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
