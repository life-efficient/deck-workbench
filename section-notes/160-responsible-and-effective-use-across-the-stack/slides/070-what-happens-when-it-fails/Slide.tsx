import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "What happens when it fails?",
  "bullets": [
    "What happens when it fails?"
  ],
  "sectionTitle": "Responsible and Effective Use Across the Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
