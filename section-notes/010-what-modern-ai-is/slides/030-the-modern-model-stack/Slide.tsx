import { StackSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The modern model stack",
  "bullets": [
    "Neural-network model",
    "Transformer",
    "Large language model",
    "Multimodal capability",
    "Text · image · audio · video · code"
  ],
  "sectionTitle": "1 · What modern AI is"
};

const props = {
  "section": "1 · What modern AI is",
  "title": "The modern model stack",
  "layers": [
    "Neural-network model",
    "Transformer",
    "Large language model",
    "Multimodal capability"
  ],
  "rail": "Text · image · audio · video · code"
};

export default function Slide() { return <StackSlide {...props} />; }
