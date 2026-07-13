import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Automations and Proactive AI",
  "bullets": [
    "Automations run agent instructions on a schedule or trigger, optionally using skills, connected tools, external data, memory, or an existing conversation's context.",
    "Cron is a useful analogy for time-based scheduling, but an agent automation can reason about current state, retrieve fresh information, select tools, adapt its actions, ask for input, and place results in a review queue.",
    "Distinguish",
    "Examples",
    "Automation design questions"
  ],
  "sectionTitle": "Automations and Proactive AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
