import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "How Agents Act and Use Computers",
  "kicker": "Section 7",
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
