import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Stable instructions and repeated context are placed first, while…",
  "bullets": [
    "Stable instructions and repeated context are placed first, while changing content comes later, to improve the chance of an exact prefix match"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
