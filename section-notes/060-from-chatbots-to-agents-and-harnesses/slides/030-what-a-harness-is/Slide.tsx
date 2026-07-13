import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "What a harness is",
  "bullets": [
    "A harness is the software environment around the model that helps it do useful work, as a climbing harness supports a climber.",
    "Examples include Codex and Claude Code; ChatGPT also provides agentic tools and surfaces.",
    "A harness can",
    "maintain conversation and working state",
    "manage system, personal, project, and task instructions",
    "manage context and compact long histories"
  ],
  "sectionTitle": "From Chatbots to Agents and Harnesses"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
