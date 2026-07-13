import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The modern productivity standard includes keeping multiple agents doing…",
  "bullets": [
    "The modern productivity standard includes keeping multiple agents doing useful, clearly bounded work while the human retains prioritization, taste, review, judgment, and accountability"
  ],
  "sectionTitle": "Parallel Work with Sub-agents and Separate Tasks"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
