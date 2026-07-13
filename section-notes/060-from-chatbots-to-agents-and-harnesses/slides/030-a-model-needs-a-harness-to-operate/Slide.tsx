import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "A model needs a harness to operate",
  "bullets": [
    "Context & instructions",
    "Maintain the task and working state",
    "Tools & environment",
    "Files, code, web, browsers and apps",
    "Coordination & persistence",
    "Sub-agents, automations and long tasks",
    "Control & verification",
    "Authentication, permissions, approvals and checks"
  ],
  "sectionTitle": "6 · Agents and harnesses"
};

const props = {
  "section": "6 · Agents and harnesses",
  "title": "A model needs a harness to operate",
  "items": [
    {
      "title": "Context & instructions",
      "body": "Maintain the task and working state"
    },
    {
      "title": "Tools & environment",
      "body": "Files, code, web, browsers and apps"
    },
    {
      "title": "Coordination & persistence",
      "body": "Sub-agents, automations and long tasks"
    },
    {
      "title": "Control & verification",
      "body": "Authentication, permissions, approvals and checks"
    }
  ],
  "note": "A harness manages limited context; it does not create context limits or context rot."
};

export default function Slide() { return <GridSlide {...props} />; }
