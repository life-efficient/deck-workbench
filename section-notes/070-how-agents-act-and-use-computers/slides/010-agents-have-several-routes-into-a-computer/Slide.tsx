import { GridSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Agents have several routes into a computer",
  "bullets": [
    "Computer UI",
    "Most human-like and general; often slow and ambiguous",
    "Browser",
    "Useful for websites without a suitable direct interface",
    "Code",
    "A general language for files, data and systems",
    "API",
    "Structured, direct and usually easier to validate"
  ],
  "sectionTitle": "7 · How agents act"
};

const props = {
  "section": "7 · How agents act",
  "title": "Agents have several routes into a computer",
  "items": [
    {
      "title": "Computer UI",
      "body": "Most human-like and general; often slow and ambiguous"
    },
    {
      "title": "Browser",
      "body": "Useful for websites without a suitable direct interface"
    },
    {
      "title": "Code",
      "body": "A general language for files, data and systems"
    },
    {
      "title": "API",
      "body": "Structured, direct and usually easier to validate"
    }
  ],
  "note": "Choose the route that is sufficiently capable, direct, reliable and observable."
};

export default function Slide() { return <GridSlide {...props} />; }
