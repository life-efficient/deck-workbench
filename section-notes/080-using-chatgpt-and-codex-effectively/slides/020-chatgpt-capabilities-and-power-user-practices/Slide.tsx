import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "ChatGPT capabilities and power-user practices",
  "bullets": [
    "Choose an appropriate model and mode for the job.",
    "Add files, images, screenshots, source documents, links, and connected apps as working context.",
    "Ask for missing information, explicit assumptions, alternatives, critique, revision, sources, and date checks.",
    "Use research, data analysis, document creation, presentations, image generation, and connected applications where appropriate.",
    "Separate exploratory conversation from a clean production brief, and move important requirements into durable artifacts when the work becomes long-running."
  ],
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
