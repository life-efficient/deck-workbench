import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "neural networks are used in deep learning",
  "bullets": [
    "neural networks are used in deep learning"
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
