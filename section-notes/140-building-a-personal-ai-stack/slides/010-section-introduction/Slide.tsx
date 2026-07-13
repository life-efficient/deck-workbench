import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "Building a Personal AI Stack",
  "kicker": "Section 14",
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
