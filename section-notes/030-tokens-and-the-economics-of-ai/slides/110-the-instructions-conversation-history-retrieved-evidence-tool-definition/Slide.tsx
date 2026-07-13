import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The instructions, conversation history, retrieved evidence, tool definitions, files,…",
  "bullets": [
    "The instructions, conversation history, retrieved evidence, tool definitions, files, and other context sent to the model"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
