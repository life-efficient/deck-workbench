import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "What triggers the run?",
  "bullets": [
    "What triggers the run?"
  ],
  "sectionTitle": "Automations and Proactive AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
