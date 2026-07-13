import { ProcessSlide, type SlideData } from "../../../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  kind: "content",
  title: "AI turns inputs into outputs",
  bullets: [
    "Prompt → response",
    "Image → classification",
    "Question → recommendation",
    "The model is the part of the system that performs the transformation.",
  ],
  sectionTitle: "1 · Recognising what AI can do",
};

export default function Slide() {
  return <ProcessSlide
    section="1 · Recognising what AI can do"
    title="AI turns inputs into outputs"
    steps={["Prompt → response", "Image → classification", "Question → recommendation"]}
    note="The model is the part of the system that performs the transformation."
  />;
}
