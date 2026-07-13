import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "Open-Weight and Open-Source Models",
  "kicker": "Section 15",
  "sectionTitle": "Open-Weight and Open-Source Models"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
