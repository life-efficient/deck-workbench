import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Retrieval-augmented generation",
  "bullets": [
    "RAG retrieves relevant external information and supplies it to the model as context before generation.",
    "A simple semantic-search flow",
    "collect source material",
    "split it into useful chunks",
    "embed each chunk",
    "store the chunks and embeddings"
  ],
  "sectionTitle": "Embeddings, Search, RAG, and Persistent Memory"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
