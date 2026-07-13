import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "How models represent language",
  "bullets": [
    "Models process tokens as numbers rather than as words with human definitions attached.",
    "An embedding is a numerical representation that places an item at coordinates in a high-dimensional space.",
    "Items with similar meaning should usually lie closer together in that space.",
    "Embeddings can represent words, passages, documents, images, users, products, or queries."
  ],
  "sectionTitle": "Embeddings, Search, RAG, and Persistent Memory"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
