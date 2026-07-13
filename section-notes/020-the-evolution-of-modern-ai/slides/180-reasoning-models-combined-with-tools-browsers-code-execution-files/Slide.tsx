import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Reasoning models combined with tools, browsers, code execution, files,…",
  "bullets": [
    "Reasoning models combined with tools, browsers, code execution, files, memory, and loops became capable of completing longer tasks rather than only answering individual prompts"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
