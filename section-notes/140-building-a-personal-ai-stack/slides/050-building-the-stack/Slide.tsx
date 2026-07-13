import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Building the stack",
  "bullets": [
    "choose the primary conversational and agent harnesses",
    "define personal and project instructions",
    "connect one or two high-value tools",
    "create a persistent memory layer",
    "turn one repeated workflow into a skill",
    "schedule one low-risk automation"
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
