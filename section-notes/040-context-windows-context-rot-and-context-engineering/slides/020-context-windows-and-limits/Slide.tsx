import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Context windows and limits",
  "bullets": [
    "The context window is the finite amount of information the model can consider in one inference.",
    "It may contain system and user instructions, conversation history, tool definitions, files, retrieved documents, images, intermediate work, and tool outputs.",
    "More context is not automatically better",
    "irrelevant material can crowd out important constraints",
    "contradictory instructions can reduce reliability",
    "old information can conflict with current information"
  ],
  "sectionTitle": "Context Windows, Context Rot, and Context Engineering"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
