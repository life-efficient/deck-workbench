import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Models increasingly used reinforcement learning to improve multi-step problem…",
  "bullets": [
    "Models increasingly used reinforcement learning to improve multi-step problem solving and learned to spend more inference-time computation checking, correcting, and changing strategy"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
