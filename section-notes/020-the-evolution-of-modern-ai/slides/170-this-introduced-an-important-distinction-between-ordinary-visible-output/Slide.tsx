import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "This introduced an important distinction between ordinary visible output…",
  "bullets": [
    "This introduced an important distinction between ordinary visible output tokens and additional internal reasoning tokens used before the answer appears"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
