import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "manage authentication, permissions, approvals, and sandboxing",
  "bullets": [
    "manage authentication, permissions, approvals, and sandboxing"
  ],
  "sectionTitle": "From Chatbots to Agents and Harnesses"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
