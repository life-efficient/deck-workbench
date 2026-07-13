import { ComparisonSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "When the desk fills, reliability can decay",
  "bullets": [
    "Clean context",
    "Relevant",
    "Current",
    "Consistent",
    "Easy to locate",
    "Context rot",
    "Crowded",
    "Contradictory"
  ],
  "sectionTitle": "4 · Context"
};

const props = {
  "section": "4 · Context",
  "title": "When the desk fills, reliability can decay",
  "left": {
    "title": "Clean context",
    "items": [
      "Relevant",
      "Current",
      "Consistent",
      "Easy to locate"
    ]
  },
  "right": {
    "title": "Context rot",
    "items": [
      "Crowded",
      "Contradictory",
      "Stale",
      "Important details buried"
    ]
  },
  "note": "Context rot is a symptom cluster, not a vocabulary test."
};

export default function Slide() { return <ComparisonSlide {...props} />; }
