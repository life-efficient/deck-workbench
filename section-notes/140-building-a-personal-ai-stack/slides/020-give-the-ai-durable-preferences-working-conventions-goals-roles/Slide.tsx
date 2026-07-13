import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Give the AI durable preferences, working conventions, goals, roles,…",
  "bullets": [
    "Give the AI durable preferences, working conventions, goals, roles, boundaries, communication style, and verification expectations"
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
