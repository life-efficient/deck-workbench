import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Responsible and Effective Use Across the Stack — continued",
  "bullets": [
    "Cover hallucination, bias, prompt injection, data leakage, tool abuse, impersonation, unsafe autonomy, over-delegation, automation bias, stale retrieval, and hidden assumptions.",
    "Match review and approval requirements to consequence, reversibility, uncertainty, sensitivity, and the number of affected people.",
    "Use logs, tests, evaluations, monitoring, red-teaming, and feedback loops to improve systems based on observed performance.",
    "Recognize hype, unsupported vendor claims, misleading benchmarks, false productivity, and output that creates more cleanup than value.",
    "Ask"
  ],
  "sectionTitle": "Responsible and Effective Use Across the Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
