import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Operational overhead",
  "bullets": [
    "Running an open-weight model may require responsibility for",
    "hardware or cloud accelerators",
    "model download and storage",
    "quantization and hardware fit",
    "inference runtimes",
    "deployment"
  ],
  "sectionTitle": "Open-Weight and Open-Source Models"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
