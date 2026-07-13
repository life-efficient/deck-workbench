import { StatementSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Language became an interface to computing",
  "bullets": [
    "Describe the outcome. The model translates intent into code, tools and computer operations.",
    "A lower skill barrier can also hide what action is actually being performed."
  ],
  "sectionTitle": "1 · What modern AI is"
};

const props = {
  "section": "1 · What modern AI is",
  "title": "Language became an interface to computing",
  "statement": "Describe the outcome. The model translates intent into code, tools and computer operations.",
  "note": "A lower skill barrier can also hide what action is actually being performed."
};

export default function Slide() { return <StatementSlide {...props} />; }
