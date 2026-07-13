import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "AI APIs and the OpenAI API platform",
  "bullets": [
    "An AI API lets an application send inputs to a model and receive generated outputs or tool decisions.",
    "OpenAI API platform",
    "projects and API keys",
    "model selection",
    "the Playground or equivalent interactive request surface",
    "text and multimodal inputs"
  ],
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
