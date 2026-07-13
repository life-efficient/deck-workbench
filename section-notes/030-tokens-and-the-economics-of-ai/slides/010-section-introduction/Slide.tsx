import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "Tokens and the Economics of AI",
  "kicker": "Section 3",
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
