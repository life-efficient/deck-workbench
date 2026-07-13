import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Business or financial metrics can become an estimate or…",
  "bullets": [
    "Business or financial metrics can become an estimate or valuation"
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
