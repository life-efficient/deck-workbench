import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "From Chatbots to Agents and Harnesses",
  "kicker": "Section 6",
  "sectionTitle": "From Chatbots to Agents and Harnesses"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
