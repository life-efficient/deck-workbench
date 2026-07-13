import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Connect the files, browsers, calendars, email, documents, spreadsheets, databases,…",
  "bullets": [
    "Connect the files, browsers, calendars, email, documents, spreadsheets, databases, repositories, task systems, and other applications used in real work"
  ],
  "sectionTitle": "Building a Personal AI Stack"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
