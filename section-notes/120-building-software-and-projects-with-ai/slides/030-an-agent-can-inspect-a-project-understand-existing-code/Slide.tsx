import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "An agent can inspect a project, understand existing code,…",
  "bullets": [
    "An agent can inspect a project, understand existing code, create and edit files, install dependencies, start an application, run tests, inspect logs, reproduce errors, and deploy changes"
  ],
  "sectionTitle": "Building Software and Projects with AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
