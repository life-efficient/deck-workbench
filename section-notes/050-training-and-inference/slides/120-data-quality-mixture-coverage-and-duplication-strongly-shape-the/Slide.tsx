import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Data quality, mixture, coverage, and duplication strongly shape the…",
  "bullets": [
    "Data quality, mixture, coverage, and duplication strongly shape the resulting capabilities and failures"
  ],
  "sectionTitle": "Training and Inference"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
