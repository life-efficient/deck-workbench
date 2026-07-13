import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "AI, models, machine learning, neural networks, and deep learning",
  "bullets": [
    "Artificial intelligence: an approach to getting computers to perform tasks that are difficult to write the step-by-step rules for how humans do them.",
    "A model: the part of an AI system that turns inputs into outputs.",
    "An image can become a classification.",
    "A prompt can become a response.",
    "A prompt can become a generated image.",
    "Business or financial metrics can become an estimate or valuation."
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
