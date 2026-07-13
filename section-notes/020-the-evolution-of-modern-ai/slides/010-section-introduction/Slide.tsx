import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "The Evolution of Modern AI",
  "kicker": "Section 2",
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
