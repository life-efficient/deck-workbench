import { TimelineSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Four breakthroughs made today’s systems possible",
  "bullets": [
    "2009–12",
    "Measurable learning",
    "ImageNet and AlexNet made deep learning progress visible.",
    "2017–20",
    "Reusable foundations",
    "Transformers and pretraining produced transferable capability.",
    "2020–22",
    "Usable generation"
  ],
  "sectionTitle": "2 · The evolution of modern AI"
};

const props = {
  "section": "2 · The evolution of modern AI",
  "title": "Four breakthroughs made today’s systems possible",
  "events": [
    {
      "date": "2009–12",
      "title": "Measurable learning",
      "detail": "ImageNet and AlexNet made deep learning progress visible."
    },
    {
      "date": "2017–20",
      "title": "Reusable foundations",
      "detail": "Transformers and pretraining produced transferable capability."
    },
    {
      "date": "2020–22",
      "title": "Usable generation",
      "detail": "Diffusion, instruction tuning and ChatGPT reached ordinary users."
    },
    {
      "date": "2024–25",
      "title": "Systems that work",
      "detail": "Reasoning models and agents shifted value toward completed tasks."
    }
  ],
  "branch": "Diffusion is a parallel generative branch—not a stage in the LLM pipeline."
};

export default function Slide() { return <TimelineSlide {...props} />; }
