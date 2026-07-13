import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "A common modern training pipeline",
  "bullets": [
    "There is no single universal frontier-model pipeline. Laboratories disclose only parts of their process, terminology varies, and stages may overlap, repeat, be omitted, or use different algorithms.",
    "A useful current conceptual pipeline is",
    "data and architecture preparation",
    "pretraining",
    "optional mid-training or continued pretraining",
    "supervised fine-tuning or instruction tuning"
  ],
  "sectionTitle": "Training and Inference"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
