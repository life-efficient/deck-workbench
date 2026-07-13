import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Combine personalization, connected tools, persistent memory, skills, and automations…",
  "bullets": [
    "Combine personalization, connected tools, persistent memory, skills, and automations so the system improves through reuse rather than starting cold"
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
