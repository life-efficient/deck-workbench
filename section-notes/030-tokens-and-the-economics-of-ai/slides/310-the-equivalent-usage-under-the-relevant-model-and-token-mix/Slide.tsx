import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "the equivalent usage under the relevant model and token-mix…",
  "bullets": [
    "the equivalent usage under the relevant model and token-mix assumptions was estimated at roughly US$4,000 per week"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
