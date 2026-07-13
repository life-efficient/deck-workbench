import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Cache reads are normally billed at a lower cached-input…",
  "bullets": [
    "Cache reads are normally billed at a lower cached-input rate, but cache-write rules and prices vary by model generation and should be checked on the live pricing page"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
