import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The Evolution of Modern AI",
  "bullets": [
    "The sequence of turning points needed to understand why the current AI stack looks the way it does, rather than a complete history of AI.",
    "ImageNet, 2009",
    "AlexNet, 2012",
    "Transformers, 2017",
    "Large-scale language-model pretraining, roughly 2018–2020"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
