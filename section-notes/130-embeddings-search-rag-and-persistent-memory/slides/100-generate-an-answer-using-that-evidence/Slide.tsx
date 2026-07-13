import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "generate an answer using that evidence",
  "bullets": [
    "generate an answer using that evidence"
  ],
  "sectionTitle": "Embeddings, Search, RAG, and Persistent Memory"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
