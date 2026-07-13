import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "prepare for a meeting",
  "bullets": [
    "prepare for a meeting"
  ],
  "sectionTitle": "Skills and Repeatable Workflows"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
