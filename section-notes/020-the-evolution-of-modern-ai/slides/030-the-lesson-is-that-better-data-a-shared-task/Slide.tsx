import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The lesson is that better data, a shared task,…",
  "bullets": [
    "The lesson is that better data, a shared task, and measurable evaluation can unlock rapid research progress"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
