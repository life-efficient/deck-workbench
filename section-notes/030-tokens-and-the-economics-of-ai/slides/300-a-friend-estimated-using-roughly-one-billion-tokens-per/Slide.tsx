import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "a friend estimated using roughly one billion tokens per…",
  "bullets": [
    "a friend estimated using roughly one billion tokens per week"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
