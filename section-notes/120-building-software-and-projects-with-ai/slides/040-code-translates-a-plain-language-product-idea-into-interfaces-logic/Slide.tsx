import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Code translates a plain-language product idea into interfaces, logic,…",
  "bullets": [
    "Code translates a plain-language product idea into interfaces, logic, data storage, integrations, automations, and services"
  ],
  "sectionTitle": "Building Software and Projects with AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
