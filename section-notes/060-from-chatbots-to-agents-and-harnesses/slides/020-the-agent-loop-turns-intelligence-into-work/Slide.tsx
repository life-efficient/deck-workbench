import { LoopSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The agent loop turns intelligence into work",
  "bullets": [
    "Outcome",
    "Inspect",
    "Decide",
    "Use a tool",
    "Observe",
    "Update",
    "Verify",
    "Human approval before consequential external action"
  ],
  "sectionTitle": "6 · Agents and harnesses"
};

const props = {
  "section": "6 · Agents and harnesses",
  "title": "The agent loop turns intelligence into work",
  "center": "Outcome",
  "steps": [
    "Inspect",
    "Decide",
    "Use a tool",
    "Observe",
    "Update",
    "Verify"
  ],
  "checkpoint": "Human approval before consequential external action"
};

export default function Slide() { return <LoopSlide {...props} />; }
