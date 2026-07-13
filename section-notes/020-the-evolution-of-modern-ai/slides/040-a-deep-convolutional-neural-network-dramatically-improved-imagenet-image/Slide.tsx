import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "A deep convolutional neural network dramatically improved ImageNet image-classification…",
  "bullets": [
    "A deep convolutional neural network dramatically improved ImageNet image-classification results using GPUs"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
