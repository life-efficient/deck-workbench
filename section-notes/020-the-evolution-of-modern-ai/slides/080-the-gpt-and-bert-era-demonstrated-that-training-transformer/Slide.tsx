import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The GPT and BERT era demonstrated that training transformer…",
  "bullets": [
    "The GPT and BERT era demonstrated that training transformer models on enormous text collections produced reusable capabilities that could transfer across many tasks"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
