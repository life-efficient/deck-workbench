import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Responsible and Effective Use Across the Stack",
  "bullets": [
    "Know whether the model is generating, retrieving, calculating, transforming, reasoning, or acting.",
    "Treat fluent output as a proposal until evidence or testing supports it.",
    "Verify facts, citations, calculations, dates, file writes, messages, external updates, and consequential actions.",
    "Preserve meaningful human control over goals, values, exceptions, approvals, accountability, correction, and redress.",
    "Understand privacy, data movement, retention, access control, and third-party exposure."
  ],
  "sectionTitle": "Responsible and Effective Use Across the Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
