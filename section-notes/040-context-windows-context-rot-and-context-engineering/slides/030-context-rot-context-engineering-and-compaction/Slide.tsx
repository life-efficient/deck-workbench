import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Context rot, context engineering, and compaction",
  "bullets": [
    "Context rot is useful industry shorthand for declining reliability as a working conversation fills with stale, noisy, contradictory, repeated, or less relevant material.",
    "Related phrases include context crowding, context distraction, stale context, documentation drift, lost-in-the-middle effects, and compounding errors.",
    "Context engineering means deliberately assembling the right instructions, evidence, tools, examples, files, retrieved material, working state, and review criteria.",
    "Compaction summarizes or prunes history while trying to preserve the information needed to continue.",
    "Compaction extends useful work but can lose nuance, exact wording, unresolved questions, or provenance.",
    "Long-running work therefore benefits from canonical files, explicit task specifications, decision logs, named sources, clean handoffs, and read-back verification."
  ],
  "sectionTitle": "Context Windows, Context Rot, and Context Engineering"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
