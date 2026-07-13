import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Context engineering is an ethical control surface",
  "bullets": [
    "Instructions",
    "What outcome and boundaries apply?",
    "Evidence",
    "What information supports the answer?",
    "Tools",
    "What may the agent access or change?",
    "Examples",
    "What behavior is being demonstrated?"
  ],
  "sectionTitle": "4 · Context"
};

const props = {
  "section": "4 · Context",
  "title": "Context engineering is an ethical control surface",
  "items": [
    {
      "title": "Instructions",
      "body": "What outcome and boundaries apply?"
    },
    {
      "title": "Evidence",
      "body": "What information supports the answer?"
    },
    {
      "title": "Tools",
      "body": "What may the agent access or change?"
    },
    {
      "title": "Examples",
      "body": "What behavior is being demonstrated?"
    },
    {
      "title": "Working state",
      "body": "What decisions must persist?"
    },
    {
      "title": "Review criteria",
      "body": "How will the result be judged?"
    }
  ],
  "note": "The context you choose shapes the decision the system can make."
};

export default function Slide() { return <GridSlide {...props} />; }
