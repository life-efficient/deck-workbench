import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Personalization",
  "bullets": [
    "Give the AI durable preferences, working conventions, goals, roles, boundaries, communication style, and verification expectations.",
    "Separate global personal preferences from project-specific instructions and task-specific briefs.",
    "Keep personalization inspectable, editable, current, and appropriately scoped."
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
