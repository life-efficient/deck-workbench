import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Use sub-agents for parallel work that must converge into…",
  "bullets": [
    "Use sub-agents for parallel work that must converge into one answer, such as independent research, accuracy/clarity/risk reviews, testing, or specialist analysis"
  ],
  "sectionTitle": "Parallel Work with Sub-agents and Separate Tasks"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
