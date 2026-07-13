import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Output tokens are often priced more highly than input…",
  "bullets": [
    "Output tokens are often priced more highly than input tokens because generation happens sequentially"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
