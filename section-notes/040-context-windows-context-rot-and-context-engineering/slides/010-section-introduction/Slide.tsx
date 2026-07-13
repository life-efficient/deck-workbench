import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "Context Windows, Context Rot, and Context Engineering",
  "kicker": "Section 4",
  "sectionTitle": "Context Windows, Context Rot, and Context Engineering"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
