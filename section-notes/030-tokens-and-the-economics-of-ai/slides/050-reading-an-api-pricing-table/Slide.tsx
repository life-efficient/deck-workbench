import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Reading an API pricing table",
  "bullets": [
    "Model-pricing tables: compare the price per million tokens for",
    "uncached input",
    "cached input",
    "output.",
    "Explain that prices vary by model and change over time, so public teaching examples should always name the model and date."
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
