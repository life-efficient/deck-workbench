import { ProcessSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "How to read AI pricing without fooling yourself",
  "bullets": [
    "Name the model",
    "Name the date",
    "Separate token types",
    "Apply the workload mix",
    "API metering and product subscriptions are different commercial models."
  ],
  "sectionTitle": "3 · Tokens and economics"
};

const props = {
  "section": "3 · Tokens and economics",
  "title": "How to read AI pricing without fooling yourself",
  "steps": [
    "Name the model",
    "Name the date",
    "Separate token types",
    "Apply the workload mix"
  ],
  "note": "API metering and product subscriptions are different commercial models."
};

export default function Slide() { return <ProcessSlide {...props} />; }
