import { Reveal, type SlideData } from "../../../app/components/SlideCanvas";

export const slideData: SlideData = { kind: "content", title: "What happens next?", kicker: "Course close", sectionTitle: "Course close" };

export default function WhatHappensNext() {
  return <div className="slide-canvas bg-primary editorial-slide shared-next-slide">
    <div className="text-eyebrow text-accent">Course close</div><h2 className="editorial-title text-primary">What happens next?</h2>
    <div className="shared-next-path">
      <Reveal step={1}><div><span>01</span><strong>Choose one useful task</strong><p>Start with work that is clear, repeatable, and worth improving.</p></div></Reveal>
      <Reveal step={2}><div><span>02</span><strong>Try it with AI</strong><p>Give context, inspect the result, and improve the workflow.</p></div></Reveal>
      <Reveal step={3}><div><span>03</span><strong>Apply responsible judgment</strong><p>Verify important outputs and keep people accountable for decisions.</p></div></Reveal>
    </div><footer className="text-caption text-secondary"><span>Applied Ethical AI</span><span>Course close</span></footer>
  </div>;
}
