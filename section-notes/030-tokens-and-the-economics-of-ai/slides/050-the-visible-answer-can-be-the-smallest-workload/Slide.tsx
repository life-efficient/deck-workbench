import { StatSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The visible answer can be the smallest workload",
  "bullets": [
    "0.5%",
    "of tokens were visible output in the cited agent workload",
    "99.5%",
    "input",
    "90%",
    "of input cached",
    "199:1",
    "input-to-output ratio"
  ],
  "sectionTitle": "3 · Tokens and economics"
};

const props = {
  "section": "3 · Tokens and economics",
  "title": "The visible answer can be the smallest workload",
  "stat": "0.5%",
  "label": "of tokens were visible output in the cited agent workload",
  "breakdown": [
    {
      "value": "99.5%",
      "label": "input"
    },
    {
      "value": "90%",
      "label": "of input cached"
    },
    {
      "value": "199:1",
      "label": "input-to-output ratio"
    }
  ],
  "note": "Illustrative case study. Preserve the model, date, plan and assumptions before presenting it publicly."
};

export default function Slide() { return <StatSlide {...props} />; }
