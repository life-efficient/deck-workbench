import { ComparisonSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "When rules are hard to write, systems learn",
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
  "title": "When rules are hard to write, systems learn",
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
      "Examples shape a model",
      "Input + learned model → output"
    ]
  },
  "note": "Ask whose examples shaped the model—and which errors they contain."
};

export default function Slide() { return <ComparisonSlide {...props} />; }
