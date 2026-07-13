import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "maintenance and upgrades",
  "bullets": [
    "maintenance and upgrades"
  ],
  "sectionTitle": "Open-Weight and Open-Source Models"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
