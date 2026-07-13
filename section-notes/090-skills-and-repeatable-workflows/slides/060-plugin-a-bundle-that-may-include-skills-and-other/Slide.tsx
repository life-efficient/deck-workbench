import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "plugin: a bundle that may include skills and other…",
  "bullets": [
    "plugin: a bundle that may include skills and other capabilities"
  ],
  "sectionTitle": "Skills and Repeatable Workflows"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
