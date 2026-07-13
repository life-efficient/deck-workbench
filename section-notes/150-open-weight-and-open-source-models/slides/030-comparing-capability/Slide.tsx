import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Comparing capability",
  "bullets": [
    "Do not compare models only through headline benchmarks.",
    "Evaluate",
    "performance on the user's real tasks",
    "the qualitative “vibe” of interaction and output",
    "instruction following",
    "reliability across longer tasks"
  ],
  "sectionTitle": "Open-Weight and Open-Source Models"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
