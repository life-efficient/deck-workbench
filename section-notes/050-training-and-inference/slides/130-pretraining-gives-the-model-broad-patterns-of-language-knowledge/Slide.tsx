import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Pretraining gives the model broad patterns of language, knowledge,…",
  "bullets": [
    "Pretraining gives the model broad patterns of language, knowledge, representation, and latent capability"
  ],
  "sectionTitle": "Training and Inference"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
