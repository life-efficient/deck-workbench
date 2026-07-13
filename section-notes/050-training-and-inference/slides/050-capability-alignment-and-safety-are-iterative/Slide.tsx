import { LoopSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Capability, alignment and safety are iterative",
  "bullets": [
    "Evaluate",
    "Data",
    "Train",
    "Post-train",
    "Red-team",
    "Deploy",
    "Learn from failures",
    "Whose data? What is rewarded? What is measured? Who remains accountable?"
  ],
  "sectionTitle": "5 · Training and inference"
};

const props = {
  "section": "5 · Training and inference",
  "title": "Capability, alignment and safety are iterative",
  "center": "Evaluate",
  "steps": [
    "Data",
    "Train",
    "Post-train",
    "Red-team",
    "Deploy",
    "Learn from failures"
  ],
  "checkpoint": "Whose data? What is rewarded? What is measured? Who remains accountable?"
};

export default function Slide() { return <LoopSlide {...props} />; }
