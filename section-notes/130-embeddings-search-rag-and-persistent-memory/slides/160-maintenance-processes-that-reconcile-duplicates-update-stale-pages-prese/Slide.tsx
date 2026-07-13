import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "maintenance processes that reconcile duplicates, update stale pages, preserve…",
  "bullets": [
    "maintenance processes that reconcile duplicates, update stale pages, preserve provenance, archive old material, and rebuild indexes"
  ],
  "sectionTitle": "Embeddings, Search, RAG, and Persistent Memory"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
