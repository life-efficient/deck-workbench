import { StackSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The modern AI stack",
  "bullets": [
    "Artificial intelligence",
    "Machine learning",
    "Neural networks",
    "Deep learning",
    "Transformers",
    "Large language models",
    "Agents",
    "Harnesses"
  ],
  "sectionTitle": "1 · What modern AI is"
};

const props = {
  "section": "1 · What modern AI is",
  "title": "The modern AI stack",
  "layers": [
    "Artificial intelligence",
    "Machine learning",
    "Neural networks",
    "Deep learning",
    "Transformers",
    "Large language models",
    "Agents",
    "Harnesses"
  ],
  "rail": "Each layer builds on the capability below it"
};

export default function Slide() { return <StackSlide {...props} />; }
