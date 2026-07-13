import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Writing and running code",
  "bullets": [
    "Code is one of the most general-purpose tools available to an agent.",
    "LLMs are particularly capable at generating code because code is a structured form of language.",
    "A harness may give an agent tools for",
    "writing and editing files",
    "running Python",
    "executing terminal commands"
  ],
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
