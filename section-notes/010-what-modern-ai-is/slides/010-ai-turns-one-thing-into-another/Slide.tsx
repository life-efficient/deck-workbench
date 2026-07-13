import { ProcessSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "AI turns one thing into another",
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
  "title": "AI turns one thing into another",
  "steps": [
    "Image → classification",
    "Prompt → response",
    "Prompt → image",
    "Metrics → valuation"
  ],
  "note": "A model is the part of the system that transforms an input into an output."
};

export default function Slide() { return <ProcessSlide {...props} />; }
