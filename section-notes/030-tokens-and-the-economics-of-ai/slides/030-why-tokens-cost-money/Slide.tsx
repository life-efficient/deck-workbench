import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Why tokens cost money",
  "bullets": [
    "Every token processed or generated requires mathematical computation on computer hardware.",
    "That computation uses accelerators, memory, networking, data-centre capacity, and energy.",
    "More tokens generally mean more work for the model provider, although exact cost also depends on the model, hardware, batching, caching, service tier, and other optimizations.",
    "Token-based API billing is a way of charging for the amount and type of model computation used."
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
