import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "InstructGPT is a useful reference point for supervised demonstrations,…",
  "bullets": [
    "InstructGPT is a useful reference point for supervised demonstrations, human preference comparisons, reward modelling, and reinforcement learning"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
