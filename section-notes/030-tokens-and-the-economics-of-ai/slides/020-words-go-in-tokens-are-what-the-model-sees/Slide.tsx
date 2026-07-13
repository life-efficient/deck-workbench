import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Words go in; tokens are what the model sees",
  "bullets": [
    "Whole word",
    "A short common word may be one token.",
    "Word fragment",
    "Longer or unusual words may be split.",
    "Punctuation",
    "Symbols can be tokens too.",
    "Code fragment",
    "Indentation and syntax have their own patterns."
  ],
  "sectionTitle": "3 · Tokens and economics"
};

const props = {
  "section": "3 · Tokens and economics",
  "title": "Words go in; tokens are what the model sees",
  "items": [
    {
      "title": "Whole word",
      "body": "A short common word may be one token."
    },
    {
      "title": "Word fragment",
      "body": "Longer or unusual words may be split."
    },
    {
      "title": "Punctuation",
      "body": "Symbols can be tokens too."
    },
    {
      "title": "Code fragment",
      "body": "Indentation and syntax have their own patterns."
    }
  ],
  "note": "Tokens are processing units—not guaranteed words or concepts."
};

export default function Slide() { return <GridSlide {...props} />; }
