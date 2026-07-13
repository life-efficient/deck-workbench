import { DecisionSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Choose the most direct reliable route",
  "bullets": [
    "What is the safest effective interface for this task?",
    "Direct interface exists",
    "Connector or API",
    "Validate scopes, inputs and outputs",
    "Bounded computation works",
    "Code or command",
    "Sandbox, test and inspect changes",
    "Human interface only"
  ],
  "sectionTitle": "7 · How agents act"
};

const props = {
  "section": "7 · How agents act",
  "title": "Choose the most direct reliable route",
  "prompt": "What is the safest effective interface for this task?",
  "branches": [
    {
      "label": "Direct interface exists",
      "route": "Connector or API",
      "caution": "Validate scopes, inputs and outputs"
    },
    {
      "label": "Bounded computation works",
      "route": "Code or command",
      "caution": "Sandbox, test and inspect changes"
    },
    {
      "label": "Human interface only",
      "route": "Browser or computer use",
      "caution": "Tighter review for ambiguity and irreversible action"
    }
  ]
};

export default function Slide() { return <DecisionSlide {...props} />; }
