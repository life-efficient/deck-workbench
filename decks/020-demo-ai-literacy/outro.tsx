import type { SlideData } from "../../app/components/SlideCanvas";

export const slideData: SlideData = { kind: "section", title: "Questions", kicker: "Practical AI Literacy", sectionTitle: "Course close" };

export default function Outro() {
  return <div className="slide-canvas bg-primary deck-cover deck-outro"><div className="cover-copy"><div className="text-eyebrow text-accent">Practical AI Literacy</div><h1 className="text-primary">Questions</h1><p className="text-secondary">Where would better judgment make AI more useful in your work?</p></div><footer className="text-caption text-secondary"><span>Teaching deck</span><span>2026</span></footer></div>;
}
