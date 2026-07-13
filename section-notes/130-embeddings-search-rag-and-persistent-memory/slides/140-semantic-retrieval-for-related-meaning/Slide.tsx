import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "semantic retrieval for related meaning",
  "bullets": [
    "semantic retrieval for related meaning"
  ],
  "sectionTitle": "Embeddings, Search, RAG, and Persistent Memory"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
