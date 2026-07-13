import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Context is the model’s finite working desk",
  "bullets": [
    "Instructions",
    "What the system and user asked for",
    "History",
    "Prior conversation and decisions",
    "Evidence",
    "Files, retrieved sources and images",
    "Tools",
    "Definitions and returned outputs"
  ],
  "sectionTitle": "4 · Context"
};

const props = {
  "section": "4 · Context",
  "title": "Context is the model’s finite working desk",
  "items": [
    {
      "title": "Instructions",
      "body": "What the system and user asked for"
    },
    {
      "title": "History",
      "body": "Prior conversation and decisions"
    },
    {
      "title": "Evidence",
      "body": "Files, retrieved sources and images"
    },
    {
      "title": "Tools",
      "body": "Definitions and returned outputs"
    },
    {
      "title": "Working state",
      "body": "Plans, drafts and intermediate results"
    },
    {
      "title": "Limits",
      "body": "Everything must fit on the desk"
    }
  ],
  "note": "More context is not automatically better."
};

export default function Slide() { return <GridSlide {...props} />; }
