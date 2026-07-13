import { RiskSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Tool use expands capability—and responsibility",
  "bullets": [
    "Read a public page",
    "Edit a local file",
    "Send a message",
    "Change a shared system",
    "Move money or affect rights",
    "Least privilege",
    "Sandbox",
    "Preview"
  ],
  "sectionTitle": "7 · How agents act"
};

const props = {
  "section": "7 · How agents act",
  "title": "Tool use expands capability—and responsibility",
  "levels": [
    "Read a public page",
    "Edit a local file",
    "Send a message",
    "Change a shared system",
    "Move money or affect rights"
  ],
  "controls": [
    "Least privilege",
    "Sandbox",
    "Preview",
    "Approval",
    "Logs",
    "Rollback",
    "Human review"
  ]
};

export default function Slide() { return <RiskSlide {...props} />; }
