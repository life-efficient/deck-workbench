import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "What “open” means",
  "bullets": [
    "Distinguish",
    "open-weight models, whose trained weights can be downloaded and run independently",
    "open-source software around the model",
    "open training data",
    "open training code",
    "open research disclosure."
  ],
  "sectionTitle": "Open-Weight and Open-Source Models"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
