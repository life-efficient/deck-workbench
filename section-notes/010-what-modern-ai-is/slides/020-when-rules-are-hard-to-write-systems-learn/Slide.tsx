import { ComparisonSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "What is machine learning?",
  "bullets": [
    "Ordinary programming",
    "Humans specify the rules",
    "Input + rules → output",
    "Machine learning",
    "Examples shape a model",
    "Input + learned model → output",
    "Ask whose examples shaped the model—and which errors they contain."
  ],
  "sectionTitle": "1 · What modern AI is"
};

const props = {
  "section": "1 · What modern AI is",
  "title": "What is machine learning?",
  "left": {
    "title": "Ordinary programming",
    "items": [
      "Humans specify the rules",
      "Input + rules → output"
    ]
  },
  "right": {
    "title": "Machine learning",
    "items": [
      "The system learns from examples",
      "Input + learned model → output"
    ]
  },
  "note": "Machine learning is useful when it is difficult to write the step-by-step rules for how humans perform a task."
};

export default function Slide() { return <ComparisonSlide {...props} />; }
