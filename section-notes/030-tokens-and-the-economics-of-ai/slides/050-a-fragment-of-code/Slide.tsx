import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "a fragment of code",
  "bullets": [
    "a fragment of code"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
