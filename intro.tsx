import type { SlideData } from "./app/components/SlideCanvas";

export const slideData: SlideData = {
  kind: "section",
  title: "Applied Ethical AI",
  kicker: "International Center for AI Research and Ethics",
  sectionTitle: "Course introduction",
};

export default function Intro() {
  return <div className="slide-canvas bg-primary deck-cover">
    <div className="cover-mark text-accent">ICAIRE</div>
    <div className="cover-copy">
      <div className="text-eyebrow text-accent">International Center for AI Research and Ethics</div>
      <h1 className="text-primary">Applied Ethical AI</h1>
      <p className="text-secondary">What AI is, how it works, and how to use it responsibly</p>
    </div>
    <footer className="text-caption text-secondary"><span>Course deck</span><span>2026</span></footer>
  </div>;
}
