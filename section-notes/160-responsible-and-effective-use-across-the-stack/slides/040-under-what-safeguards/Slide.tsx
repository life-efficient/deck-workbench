import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Under what safeguards?",
  "bullets": [
    "Under what safeguards?"
  ],
  "sectionTitle": "Responsible and Effective Use Across the Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
