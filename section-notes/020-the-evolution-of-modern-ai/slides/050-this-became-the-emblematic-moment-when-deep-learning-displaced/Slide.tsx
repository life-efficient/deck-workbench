import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "This became the emblematic moment when deep learning displaced…",
  "bullets": [
    "This became the emblematic moment when deep learning displaced many hand-engineered approaches as the dominant practical direction in computer vision"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
