import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "create a presentation",
  "bullets": [
    "create a presentation"
  ],
  "sectionTitle": "Skills and Repeatable Workflows"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
