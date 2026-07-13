import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "What an agent is",
  "bullets": [
    "An agent is a model operating in a loop to pursue an objective over multiple steps.",
    "It can inspect the current state, decide what to do, use a tool, observe the result, adjust its plan, and continue.",
    "Agent tasks may be interactive, sequential, long-running, scheduled, event-triggered, or split across specialist agents.",
    "As models improve at reasoning, tool use, and long-horizon reliability, agents can tackle longer, more ambiguous, and more consequential work.",
    "Distinguish",
    "a one-shot answer"
  ],
  "sectionTitle": "From Chatbots to Agents and Harnesses"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
