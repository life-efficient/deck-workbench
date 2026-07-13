import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "create a persistent memory layer",
  "bullets": [
    "create a persistent memory layer"
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
