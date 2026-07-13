import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Skills, memory, and automations as an operating layer",
  "bullets": [
    "Package repeated work into skills.",
    "Add automations when work should happen proactively, on a schedule, after an event, or when monitored state changes.",
    "Combine personalization, connected tools, persistent memory, skills, and automations so the system improves through reuse rather than starting cold.",
    "Start with one high-value repeated workflow rather than connecting everything at once."
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
