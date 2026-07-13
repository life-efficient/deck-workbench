import type { SlideData } from "../../app/components/SlideCanvas";

export const slideData: SlideData = { kind: "section", title: "Practical AI Literacy", kicker: "Demonstration deck", sectionTitle: "Course introduction" };

export default function Intro() {
  return <div className="slide-canvas bg-primary deck-cover"><div className="cover-mark text-accent">DEMO</div><div className="cover-copy"><div className="text-eyebrow text-accent">Demonstration deck</div><h1 className="text-primary">Practical AI Literacy</h1><p className="text-secondary">Recognise what AI can do—and decide how carefully to check it.</p></div><footer className="text-caption text-secondary"><span>Teaching deck</span><span>2026</span></footer></div>;
}
