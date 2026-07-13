import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Training versus inference",
  "bullets": [
    "Training changes the model's parameters by learning from data, demonstrations, preferences, rewards, and evaluation feedback.",
    "Inference uses the trained model to process a new input and generate a result.",
    "Training is generally an expensive model-building process performed by a model developer.",
    "Inference is what happens when a user sends a prompt, an application calls an AI API, or an agent decides its next step.",
    "Reasoning models can use more computation during inference to explore, check, and revise a solution without changing the underlying model weights."
  ],
  "sectionTitle": "Training and Inference"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
