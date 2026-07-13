import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Give the least access required and understand where data…",
  "bullets": [
    "Give the least access required and understand where data travels, who stores it, how long it is retained, what the agent may do, and what requires approval"
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
