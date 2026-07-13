import { StackSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "From AI to accountable action",
  "bullets": [
    "Artificial intelligence",
    "Machine learning",
    "Deep learning & neural networks",
    "Transformers",
    "Large language models",
    "Agents",
    "Harnesses & real-world action",
    "Human purpose · oversight · accountability"
  ],
  "sectionTitle": "1 · What modern AI is"
};

const props = {
  "section": "1 · What modern AI is",
  "title": "From AI to accountable action",
  "layers": [
    "Artificial intelligence",
    "Machine learning",
    "Deep learning & neural networks",
    "Transformers",
    "Large language models",
    "Agents",
    "Harnesses & real-world action"
  ],
  "rail": "Human purpose · oversight · accountability"
};

export default function Slide() { return <StackSlide {...props} />; }
