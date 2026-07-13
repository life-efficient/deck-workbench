import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Persistent memory",
  "bullets": [
    "A useful AI system should not require the user to re-explain important context every session.",
    "Persistent memory can combine",
    "canonical human-readable pages for current understanding and decisions",
    "raw source files for original evidence",
    "lexical search for exact names, IDs, dates, URLs, and phrases",
    "semantic retrieval for related meaning"
  ],
  "sectionTitle": "Embeddings, Search, RAG, and Persistent Memory"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
