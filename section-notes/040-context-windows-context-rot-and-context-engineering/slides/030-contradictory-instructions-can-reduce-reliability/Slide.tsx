import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "contradictory instructions can reduce reliability",
  "bullets": [
    "contradictory instructions can reduce reliability"
  ],
  "sectionTitle": "Context Windows, Context Rot, and Context Engineering"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
