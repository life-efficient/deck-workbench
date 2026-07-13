import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "It is not a stage in the LLM pipeline;…",
  "bullets": [
    "It is not a stage in the LLM pipeline; it is a different family of generative approaches worth understanding alongside language models"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
