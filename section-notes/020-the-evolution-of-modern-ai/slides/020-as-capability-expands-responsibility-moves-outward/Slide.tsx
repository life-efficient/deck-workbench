import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "As capability expands, responsibility moves outward",
  "bullets": [
    "Data",
    "Who is represented—and omitted?",
    "Model",
    "How reliable is the learned behavior?",
    "Interface",
    "What does fluency hide?",
    "Agent",
    "What may it do?"
  ],
  "sectionTitle": "2 · The evolution of modern AI"
};

const props = {
  "section": "2 · The evolution of modern AI",
  "title": "As capability expands, responsibility moves outward",
  "items": [
    {
      "title": "Data",
      "body": "Who is represented—and omitted?"
    },
    {
      "title": "Model",
      "body": "How reliable is the learned behavior?"
    },
    {
      "title": "Interface",
      "body": "What does fluency hide?"
    },
    {
      "title": "Agent",
      "body": "What may it do?"
    },
    {
      "title": "Harness",
      "body": "What access and approval exist?"
    },
    {
      "title": "Human",
      "body": "Who remains accountable?"
    }
  ]
};

export default function Slide() { return <GridSlide {...props} />; }
