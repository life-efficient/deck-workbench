import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Codex capabilities and power-user practices",
  "bullets": [
    "Understand tasks, turns, working directories, files, permissions, artifacts, and local versus remote execution.",
    "Use the in-app browser for research, website operation, application testing, inspection, and verification.",
    "Configure task-list presentation, including chronological ordering where available.",
    "Use separate tasks for parallel work and built-in task-management capabilities for fan-out.",
    "Inspect, steer, stop, and synthesize sub-agent work.",
    "Use Codex remotely or on mobile for monitoring, reviewing, and continuing work away from the main machine."
  ],
  "sectionTitle": "Using ChatGPT and Codex Effectively"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
