import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "using keyboard shortcuts",
  "bullets": [
    "using keyboard shortcuts"
  ],
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
