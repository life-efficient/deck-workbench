import { SectionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "section",
  "title": "Using ChatGPT and Codex Effectively",
  "kicker": "Section 8",
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <SectionSlide title={slideData.title} kicker={slideData.kicker!} />; }
