import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Server",
  "bullets": [
    "Server: a continuously available process that responds to requests or runs jobs"
  ],
  "sectionTitle": "Building Software and Projects with AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
