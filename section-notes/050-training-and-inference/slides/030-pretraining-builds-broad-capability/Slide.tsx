import { StatementSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Pretraining builds broad capability",
  "bullets": [
    "Predict what comes next—across enormous collections of internet, licensed, curated and synthetic data.",
    "The result is a broadly capable base model, not yet a polished assistant."
  ],
  "sectionTitle": "5 · Training and inference"
};

const props = {
  "section": "5 · Training and inference",
  "title": "Pretraining builds broad capability",
  "statement": "Predict what comes next—across enormous collections of internet, licensed, curated and synthetic data.",
  "note": "The result is a broadly capable base model, not yet a polished assistant."
};

export default function Slide() { return <StatementSlide {...props} />; }
