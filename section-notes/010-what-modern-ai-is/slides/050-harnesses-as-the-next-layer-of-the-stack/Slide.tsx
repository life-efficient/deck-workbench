import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Harnesses as the next layer of the stack",
  "bullets": [
    "A harness is the software environment around a model that turns model capability into a useful working agent.",
    "The harness is the next infrastructure layer in the stack",
    "agents run on LLMs",
    "LLMs use transformers",
    "transformers are neural-network architectures",
    "neural networks are used in deep learning"
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
