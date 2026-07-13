import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "run code and tests",
  "bullets": [
    "run code and tests"
  ],
  "sectionTitle": "From Chatbots to Agents and Harnesses"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
