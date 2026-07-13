import { ComparisonSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Training changes the model; inference uses it",
  "bullets": [
    "Training",
    "Learn from data and feedback",
    "Change model parameters",
    "Expensive model-building process",
    "Inference",
    "Process a new input",
    "Generate an answer or next action",
    "More reasoning compute does not change weights"
  ],
  "sectionTitle": "5 · Training and inference"
};

const props = {
  "section": "5 · Training and inference",
  "title": "Training changes the model; inference uses it",
  "left": {
    "title": "Training",
    "items": [
      "Learn from data and feedback",
      "Change model parameters",
      "Expensive model-building process"
    ]
  },
  "right": {
    "title": "Inference",
    "items": [
      "Process a new input",
      "Generate an answer or next action",
      "More reasoning compute does not change weights"
    ]
  }
};

export default function Slide() { return <ComparisonSlide {...props} />; }
