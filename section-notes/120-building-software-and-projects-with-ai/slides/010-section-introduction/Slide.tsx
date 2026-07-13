import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "Building Software and Projects with AI",
  "kicker": "Section 12",
  "sectionTitle": "Building Software and Projects with AI"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
