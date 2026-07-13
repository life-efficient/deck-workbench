import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "skill: a reusable procedure for a category of tasks",
  "bullets": [
    "skill: a reusable procedure for a category of tasks"
  ],
  "sectionTitle": "Skills and Repeatable Workflows"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
