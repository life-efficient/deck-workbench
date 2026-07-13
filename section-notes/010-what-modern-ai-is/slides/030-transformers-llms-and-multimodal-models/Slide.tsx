import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Transformers, LLMs, and multimodal models",
  "bullets": [
    "Transformers: a neural-network architecture that became especially effective for language and other sequential or multimodal data.",
    "Large language models: transformer-based models trained to process and generate language as sequences of tokens.",
    "Multimodal models: models that accept or produce combinations of text, images, audio, video, code, and structured data.",
    "Natural language becomes a general interface to computing",
    "people can describe outcomes rather than learn every application's controls or programming syntax",
    "models can translate natural-language intentions into code, tool calls, and computer operations."
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
