import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "One request contains four token flows",
  "bullets": [
    "Input",
    "Instructions, history, evidence, files and tools",
    "Cached input",
    "Repeated prefix computation can be reused more cheaply",
    "Reasoning",
    "Internal work before the visible answer",
    "Output",
    "New visible text, code or tool arguments"
  ],
  "sectionTitle": "3 · Tokens and economics"
};

const props = {
  "section": "3 · Tokens and economics",
  "title": "One request contains four token flows",
  "items": [
    {
      "title": "Input",
      "body": "Instructions, history, evidence, files and tools"
    },
    {
      "title": "Cached input",
      "body": "Repeated prefix computation can be reused more cheaply"
    },
    {
      "title": "Reasoning",
      "body": "Internal work before the visible answer"
    },
    {
      "title": "Output",
      "body": "New visible text, code or tool arguments"
    }
  ],
  "note": "Caching reuses computation—not an old answer. Reasoning is billed as output in the referenced usage model."
};

export default function Slide() { return <GridSlide {...props} />; }
