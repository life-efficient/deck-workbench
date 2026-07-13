import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "From LLMs to agents",
  "bullets": [
    "An LLM generates a response to an input.",
    "An agent uses an LLM repeatedly to pursue an outcome across multiple steps.",
    "An agent can",
    "decide what to do next",
    "use tools",
    "observe results"
  ],
  "sectionTitle": "What Modern AI Is"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
