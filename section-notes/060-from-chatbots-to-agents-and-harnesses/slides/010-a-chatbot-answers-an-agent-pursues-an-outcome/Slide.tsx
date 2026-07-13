import { ComparisonSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "A chatbot answers. An agent pursues an outcome.",
  "bullets": [
    "Answer or conversation",
    "Respond to the current prompt",
    "The human drives each next step",
    "Agentic workflow",
    "Plan and research",
    "Act, verify and revise",
    "Continue toward the outcome"
  ],
  "sectionTitle": "6 · Agents and harnesses"
};

const props = {
  "section": "6 · Agents and harnesses",
  "title": "A chatbot answers. An agent pursues an outcome.",
  "left": {
    "title": "Answer or conversation",
    "items": [
      "Respond to the current prompt",
      "The human drives each next step"
    ]
  },
  "right": {
    "title": "Agentic workflow",
    "items": [
      "Plan and research",
      "Act, verify and revise",
      "Continue toward the outcome"
    ]
  }
};

export default function Slide() { return <ComparisonSlide {...props} />; }
