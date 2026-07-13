import { ProcessSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Compaction preserves continuity—but can lose meaning",
  "bullets": [
    "Long history",
    "Summarize & prune",
    "Carry forward essentials",
    "Continue working",
    "At risk: nuance, exact wording, unresolved issues and provenance. Preserve canonical files, decision logs and named sources."
  ],
  "sectionTitle": "4 · Context"
};

const props = {
  "section": "4 · Context",
  "title": "Compaction preserves continuity—but can lose meaning",
  "steps": [
    "Long history",
    "Summarize & prune",
    "Carry forward essentials",
    "Continue working"
  ],
  "note": "At risk: nuance, exact wording, unresolved issues and provenance. Preserve canonical files, decision logs and named sources."
};

export default function Slide() { return <ProcessSlide {...props} />; }
