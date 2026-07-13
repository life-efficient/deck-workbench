import { ProcessSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Tokens are units of computation and cost",
  "bullets": [
    "Token stream",
    "Accelerators & memory",
    "Networks & data centres",
    "Answer + usage meter",
    "Exact cost also depends on the model, hardware, batching, caching and service tier."
  ],
  "sectionTitle": "3 · Tokens and economics"
};

const props = {
  "section": "3 · Tokens and economics",
  "title": "Tokens are units of computation and cost",
  "steps": [
    "Token stream",
    "Accelerators & memory",
    "Networks & data centres",
    "Answer + usage meter"
  ],
  "note": "Exact cost also depends on the model, hardware, batching, caching and service tier."
};

export default function Slide() { return <ProcessSlide {...props} />; }
