import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Diffusion emerged as a parallel generative-model branch, especially for…",
  "bullets": [
    "Diffusion emerged as a parallel generative-model branch, especially for images and later audio and video"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
