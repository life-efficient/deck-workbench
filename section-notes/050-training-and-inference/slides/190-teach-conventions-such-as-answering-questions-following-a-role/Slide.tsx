import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Teach conventions such as answering questions, following a role,…",
  "bullets": [
    "Teach conventions such as answering questions, following a role, using tools, producing structured output, or refusing inappropriate requests"
  ],
  "sectionTitle": "Training and Inference"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
