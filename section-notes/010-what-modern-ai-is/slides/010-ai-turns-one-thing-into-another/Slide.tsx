import { ProcessSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "What is a model?",
  "bullets": [
    "Image → classification",
    "Prompt → response",
    "Prompt → image",
    "Metrics → valuation",
    "A model is the part of the system that transforms an input into an output."
  ],
  "sectionTitle": "1 · What modern AI is"
};

const props = {
  "section": "1 · What modern AI is",
  "title": "What is a model?",
  "steps": [
    "Image → classification",
    "Prompt → response",
    "Prompt → image",
    "Metrics → valuation"
  ],
  "note": "A model is the part of an AI system that turns an input into an output. Inputs and outputs are ultimately represented as numbers."
};

export default function Slide() { return <ProcessSlide {...props} />; }
