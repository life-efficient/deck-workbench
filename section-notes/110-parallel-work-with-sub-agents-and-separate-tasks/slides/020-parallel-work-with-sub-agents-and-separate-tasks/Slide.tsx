import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Parallel Work with Sub-agents and Separate Tasks",
  "bullets": [
    "Sub-agents are delegated workers inside an orchestrated parent workflow. They handle bounded work and return findings, tests, reviews, summaries, or artifacts for the parent to synthesize.",
    "Separate tasks or threads are independently managed conversations with their own context, history, working state, lifecycle, and outputs.",
    "Separate-task context does not automatically merge into the originating task, but results can still be inspected, linked, summarized, or handed back.",
    "Use sub-agents for parallel work that must converge into one answer, such as independent research, accuracy/clarity/risk reviews, testing, or specialist analysis.",
    "Use separate tasks for durable workstreams that may continue independently."
  ],
  "sectionTitle": "Parallel Work with Sub-agents and Separate Tasks"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
