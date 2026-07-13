import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "How AI writes software",
  "bullets": [
    "Code is text, and language models are strong at generating and transforming text.",
    "An agent can inspect a project, understand existing code, create and edit files, install dependencies, start an application, run tests, inspect logs, reproduce errors, and deploy changes.",
    "Code translates a plain-language product idea into interfaces, logic, data storage, integrations, automations, and services.",
    "A robust loop is: specify, inspect, plan, implement, run, test, review, and iterate."
  ],
  "sectionTitle": "Building Software and Projects with AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
