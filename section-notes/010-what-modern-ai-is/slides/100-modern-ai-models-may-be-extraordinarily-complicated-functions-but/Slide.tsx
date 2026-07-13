import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Modern AI models may be extraordinarily complicated functions, but…",
  "bullets": [
    "Modern AI models may be extraordinarily complicated functions, but they still perform the same fundamental operation of turning inputs into outputs"
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
