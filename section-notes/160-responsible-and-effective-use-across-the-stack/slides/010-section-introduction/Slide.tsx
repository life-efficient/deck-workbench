import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "Responsible and Effective Use Across the Stack",
  "kicker": "Section 16",
  "sectionTitle": "Responsible and Effective Use Across the Stack"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
