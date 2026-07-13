import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Understand tasks, turns, working directories, files, permissions, artifacts, and…",
  "bullets": [
    "Understand tasks, turns, working directories, files, permissions, artifacts, and local versus remote execution"
  ],
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
