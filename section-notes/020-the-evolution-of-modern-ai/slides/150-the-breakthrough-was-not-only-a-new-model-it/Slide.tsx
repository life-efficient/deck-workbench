import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The breakthrough was not only a new model; it…",
  "bullets": [
    "The breakthrough was not only a new model; it was a usable conversational product that made iteration, clarification, and practical assistance accessible to ordinary users"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
