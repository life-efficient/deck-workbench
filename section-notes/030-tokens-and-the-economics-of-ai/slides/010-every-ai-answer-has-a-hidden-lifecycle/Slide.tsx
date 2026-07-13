import { ProcessSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Every AI answer has a hidden lifecycle",
  "bullets": [
    "Prompt",
    "Tokens & computation",
    "Bounded context",
    "Trained model",
    "Answer",
    "What looks like one response is the endpoint of a resource and decision chain."
  ],
  "sectionTitle": "3 · Tokens and economics"
};

const props = {
  "section": "3 · Tokens and economics",
  "title": "Every AI answer has a hidden lifecycle",
  "steps": [
    "Prompt",
    "Tokens & computation",
    "Bounded context",
    "Trained model",
    "Answer"
  ],
  "note": "What looks like one response is the endpoint of a resource and decision chain."
};

export default function Slide() { return <ProcessSlide {...props} />; }
