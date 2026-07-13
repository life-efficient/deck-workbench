import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "add them to the model's context",
  "bullets": [
    "add them to the model's context"
  ],
  "sectionTitle": "Embeddings, Search, RAG, and Persistent Memory"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
