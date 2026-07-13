import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Inputs are converted into numbers, the function transforms those…",
  "bullets": [
    "Inputs are converted into numbers, the function transforms those numbers, and its numerical outputs are converted back into whatever form they are meant to represent"
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
