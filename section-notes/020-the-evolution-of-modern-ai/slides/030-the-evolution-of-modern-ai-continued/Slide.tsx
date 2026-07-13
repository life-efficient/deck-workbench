import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The Evolution of Modern AI — continued",
  "bullets": [
    "Diffusion models, 2020 onward",
    "Instruction tuning and RLHF, leading into 2022",
    "ChatGPT, November 2022",
    "Reasoning models, 2024 onward",
    "Agents and long-running work, 2025 onward"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
