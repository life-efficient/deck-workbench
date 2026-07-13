import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "large logs and tool outputs can distract from the…",
  "bullets": [
    "large logs and tool outputs can distract from the task"
  ],
  "sectionTitle": "Context Windows, Context Rot, and Context Engineering"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
