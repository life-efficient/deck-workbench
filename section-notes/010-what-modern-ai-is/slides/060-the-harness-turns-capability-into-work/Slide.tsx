import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The harness turns capability into work",
  "bullets": [
    "Context & memory",
    "Instructions, working state and durable knowledge",
    "Tools & environment",
    "Files, code, browsers, computers and apps",
    "Control",
    "Permissions, approvals and verification",
    "Orchestration",
    "Sub-agents, automations and long-running tasks"
  ],
  "sectionTitle": "1 · What modern AI is"
};

const props = {
  "section": "1 · What modern AI is",
  "title": "The harness turns capability into work",
  "items": [
    {
      "title": "Context & memory",
      "body": "Instructions, working state and durable knowledge"
    },
    {
      "title": "Tools & environment",
      "body": "Files, code, browsers, computers and apps"
    },
    {
      "title": "Control",
      "body": "Permissions, approvals and verification"
    },
    {
      "title": "Orchestration",
      "body": "Sub-agents, automations and long-running tasks"
    }
  ],
  "note": "The model supplies capability. The harness supplies reach, persistence and boundaries."
};

export default function Slide() { return <GridSlide {...props} />; }
