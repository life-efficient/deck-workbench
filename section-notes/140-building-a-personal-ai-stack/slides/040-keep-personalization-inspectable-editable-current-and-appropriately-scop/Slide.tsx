import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Keep personalization inspectable, editable, current, and appropriately scoped",
  "bullets": [
    "Keep personalization inspectable, editable, current, and appropriately scoped"
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
