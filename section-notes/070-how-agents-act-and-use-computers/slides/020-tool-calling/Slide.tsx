import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Tool calling",
  "bullets": [
    "A model can select a tool and generate the structured arguments needed to call it.",
    "The harness validates and executes the call and returns the result to the model.",
    "The agent uses that result to decide what to do next.",
    "Tool use creates a recurring loop",
    "decide",
    "act"
  ],
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
