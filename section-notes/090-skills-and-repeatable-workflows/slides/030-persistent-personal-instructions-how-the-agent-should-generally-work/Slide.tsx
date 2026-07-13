import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "persistent personal instructions: how the agent should generally work…",
  "bullets": [
    "persistent personal instructions: how the agent should generally work for this user"
  ],
  "sectionTitle": "Skills and Repeatable Workflows"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
