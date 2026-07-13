import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Post-training shapes useful behavior",
  "bullets": [
    "Instruction tuning",
    "Demonstrations turn continuation into following a request",
    "Preference learning",
    "Comparisons teach which responses are preferred",
    "Reward methods",
    "RLHF, DPO, RLAIF and rejection sampling form a toolbox",
    "Alignment choices",
    "Helpful, honest, safe and clear are judgments—not neutral facts"
  ],
  "sectionTitle": "5 · Training and inference"
};

const props = {
  "section": "5 · Training and inference",
  "title": "Post-training shapes useful behavior",
  "items": [
    {
      "title": "Instruction tuning",
      "body": "Demonstrations turn continuation into following a request"
    },
    {
      "title": "Preference learning",
      "body": "Comparisons teach which responses are preferred"
    },
    {
      "title": "Reward methods",
      "body": "RLHF, DPO, RLAIF and rejection sampling form a toolbox"
    },
    {
      "title": "Alignment choices",
      "body": "Helpful, honest, safe and clear are judgments—not neutral facts"
    }
  ],
  "note": "Post-training is an umbrella, not one algorithm."
};

export default function Slide() { return <GridSlide {...props} />; }
