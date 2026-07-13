import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Separate-task context does not automatically merge into the originating…",
  "bullets": [
    "Separate-task context does not automatically merge into the originating task, but results can still be inspected, linked, summarized, or handed back"
  ],
  "sectionTitle": "Parallel Work with Sub-agents and Separate Tasks"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
