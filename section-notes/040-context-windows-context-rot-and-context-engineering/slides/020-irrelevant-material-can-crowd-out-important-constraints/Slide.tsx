import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "irrelevant material can crowd out important constraints",
  "bullets": [
    "irrelevant material can crowd out important constraints"
  ],
  "sectionTitle": "Context Windows, Context Rot, and Context Engineering"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
