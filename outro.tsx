import type { SlideData } from "./app/components/SlideCanvas";

export const slideData: SlideData = {
  kind: "section",
  title: "Questions and discussion",
  kicker: "Applied Ethical AI",
  sectionTitle: "Course close",
};

export default function Outro() {
  return <div className="slide-canvas bg-primary deck-cover deck-outro">
    <div className="cover-copy">
      <div className="text-eyebrow text-accent">Applied Ethical AI</div>
      <h1 className="text-primary">Questions and discussion</h1>
      <p className="text-secondary">What would make an AI system useful—and responsible—in your work?</p>
    </div>
    <footer className="text-caption text-secondary"><span>ICAIRE</span><span>2026</span></footer>
  </div>;
}
