import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "the total-token mix was therefore approximately 89.55% cached input,…",
  "bullets": [
    "the total-token mix was therefore approximately 89.55% cached input, 9.95% uncached input, and 0.5% output"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
