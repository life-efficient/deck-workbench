import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Computer use",
  "bullets": [
    "Computer-use tools allow a model to interact with a graphical interface through actions such as",
    "moving the pointer",
    "clicking",
    "scrolling",
    "typing",
    "using keyboard shortcuts"
  ],
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
