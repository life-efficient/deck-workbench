import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "deep learning is an approach to machine learning",
  "bullets": [
    "deep learning is an approach to machine learning"
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
