import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Separate tasks or threads",
  "bullets": [
    "Separate tasks or threads are independently managed conversations with their own context, history, working state, lifecycle, and outputs"
  ],
  "sectionTitle": "Parallel Work with Sub-agents and Separate Tasks"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
