import { ProcessSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "How a base model becomes a useful assistant",
  "bullets": [
    "Data & architecture",
    "Broad pretraining",
    "Optional mid-training",
    "Assistant post-training",
    "Deployment",
    "Real frontier recipes vary, overlap, repeat and omit stages."
  ],
  "sectionTitle": "5 · Training and inference"
};

const props = {
  "section": "5 · Training and inference",
  "title": "How a base model becomes a useful assistant",
  "steps": [
    "Data & architecture",
    "Broad pretraining",
    "Optional mid-training",
    "Assistant post-training",
    "Deployment"
  ],
  "note": "Real frontier recipes vary, overlap, repeat and omit stages."
};

export default function Slide() { return <ProcessSlide {...props} />; }
