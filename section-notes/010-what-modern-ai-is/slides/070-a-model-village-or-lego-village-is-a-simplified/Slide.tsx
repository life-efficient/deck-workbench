import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "A model village or Lego village is a simplified…",
  "bullets": [
    "A model village or Lego village is a simplified representation of a real village: it leaves out most of reality, but can still be useful for understanding the thing it represents"
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
