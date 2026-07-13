import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "add verification, permission boundaries, backups, and maintenance",
  "bullets": [
    "add verification, permission boundaries, backups, and maintenance"
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
