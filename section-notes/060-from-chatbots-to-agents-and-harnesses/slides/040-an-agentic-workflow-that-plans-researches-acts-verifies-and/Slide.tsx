import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "an agentic workflow that plans, researches, acts, verifies, and…",
  "bullets": [
    "an agentic workflow that plans, researches, acts, verifies, and revises"
  ],
  "sectionTitle": "From Chatbots to Agents and Harnesses"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
