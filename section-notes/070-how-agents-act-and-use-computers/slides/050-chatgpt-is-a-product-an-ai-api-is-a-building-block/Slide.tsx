import { ComparisonSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "ChatGPT is a product; an AI API is a building block",
  "bullets": [
    "ChatGPT",
    "A finished user application",
    "Models, tools and interface already assembled",
    "OpenAI API",
    "A programmable building block",
    "Your application chooses models, inputs, tools and controls",
    "A harness may call one or more model APIs behind the scenes. Keys, scopes, usage and limits are governance mechanisms."
  ],
  "sectionTitle": "7 · How agents act"
};

const props = {
  "section": "7 · How agents act",
  "title": "ChatGPT is a product; an AI API is a building block",
  "left": {
    "title": "ChatGPT",
    "items": [
      "A finished user application",
      "Models, tools and interface already assembled"
    ]
  },
  "right": {
    "title": "OpenAI API",
    "items": [
      "A programmable building block",
      "Your application chooses models, inputs, tools and controls"
    ]
  },
  "note": "A harness may call one or more model APIs behind the scenes. Keys, scopes, usage and limits are governance mechanisms."
};

export default function Slide() { return <ComparisonSlide {...props} />; }
