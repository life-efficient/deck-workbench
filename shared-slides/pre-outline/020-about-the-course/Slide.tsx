import { Reveal, type SlideData } from "../../../app/components/SlideCanvas";

export const slideData: SlideData = { kind: "content", title: "About the course", kicker: "Course introduction", sectionTitle: "Course introduction" };
const outcomes = [["Understand", "What AI is"], ["Explain", "How it works"], ["Apply", "How to use it"], ["Evaluate", "How to use it responsibly"]];

export default function AboutTheCourse() {
  return <div className="slide-canvas bg-primary editorial-slide shared-course-slide">
    <div className="text-eyebrow text-accent">Course introduction</div><h2 className="editorial-title text-primary">About the course</h2>
    <div className="shared-course-layout">
      <Reveal step={1}><p className="shared-course-statement">A practical foundation for understanding, using, and evaluating modern AI.</p></Reveal>
      <div className="shared-course-outcomes">{outcomes.map(([verb, outcome], index) => <Reveal step={index + 2} key={verb}><div><span>{verb}</span><strong>{outcome}</strong></div></Reveal>)}</div>
    </div><footer className="text-caption text-secondary"><span>Applied Ethical AI</span><span>Course introduction</span></footer>
  </div>;
}
