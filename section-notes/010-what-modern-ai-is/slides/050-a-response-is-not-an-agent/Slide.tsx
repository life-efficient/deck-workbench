import { ComparisonSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "A response is not an agent",
  "bullets": [
    "LLM response",
    "Prompt",
    "Generate",
    "Return an answer",
    "Agent",
    "Pursue an outcome",
    "Use tools and observe",
    "Revise until done—or ask"
  ],
  "sectionTitle": "1 · What modern AI is"
};

const props = {
  "section": "1 · What modern AI is",
  "title": "A response is not an agent",
  "left": {
    "title": "LLM response",
    "items": [
      "Prompt",
      "Generate",
      "Return an answer"
    ]
  },
  "right": {
    "title": "Agent",
    "items": [
      "Pursue an outcome",
      "Use tools and observe",
      "Revise until done—or ask"
    ]
  },
  "note": "The loop increases usefulness and the surface for compounding error."
};

export default function Slide() { return <ComparisonSlide {...props} />; }
