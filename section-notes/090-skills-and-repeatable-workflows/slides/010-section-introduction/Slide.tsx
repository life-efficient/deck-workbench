import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "Skills and Repeatable Workflows",
  "kicker": "Section 9",
  "sectionTitle": "Skills and Repeatable Workflows"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
