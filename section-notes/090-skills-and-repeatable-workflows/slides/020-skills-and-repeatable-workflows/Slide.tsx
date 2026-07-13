import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Skills and Repeatable Workflows",
  "bullets": [
    "A skill is a reusable workflow stored as instructions, often with reference material, templates, examples, scripts, tests, or assets.",
    "It is similar to a long structured prompt that can be selected automatically, invoked by name, or exposed through a slash command.",
    "Good skills define triggers, required inputs, ordered steps, decision points, safeguards, failure conditions, output shape, and verification.",
    "Skills turn a successful one-off interaction into a repeatable operating process.",
    "Distinguish"
  ],
  "sectionTitle": "Skills and Repeatable Workflows"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
