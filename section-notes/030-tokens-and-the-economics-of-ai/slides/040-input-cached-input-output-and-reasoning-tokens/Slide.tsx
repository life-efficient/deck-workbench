import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Input, cached-input, output, and reasoning tokens",
  "bullets": [
    "Input tokens",
    "The instructions, conversation history, retrieved evidence, tool definitions, files, and other context sent to the model.",
    "Long agent tasks can contain far more input than visible output because the harness repeatedly resends or reconstructs working context.",
    "Cached-input tokens",
    "Input tokens from an exact repeated prompt prefix whose earlier computation can be reused.",
    "Caching does not replay an old answer; the model still generates a new response."
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
