import { Reveal, type SlideData } from "../../../app/components/SlideCanvas";

export const slideData: SlideData = { kind: "content", title: "Your instructor", kicker: "Course introduction", sectionTitle: "Course introduction" };

export default function AboutYourInstructor() {
  return <div className="slide-canvas bg-primary editorial-slide shared-profile-slide">
    <div className="text-eyebrow text-accent">Course introduction</div><h2 className="editorial-title text-primary">Your instructor</h2>
    <div className="shared-profile-layout">
      <Reveal step={1}><div className="shared-profile-name"><span className="shared-monogram">HA</span><div><strong>Harry Aberg</strong><span>Applied AI practitioner and educator</span></div></div></Reveal>
      <div className="shared-profile-points">
        <Reveal step={2}><div><span>01</span><strong>Builds with AI</strong><p>Creates practical agent systems, products, and workflows.</p></div></Reveal>
        <Reveal step={3}><div><span>02</span><strong>Teaches from practice</strong><p>Connects the underlying concepts to how people use AI today.</p></div></Reveal>
        <Reveal step={4}><div><span>03</span><strong>Focuses on responsible use</strong><p>Treats judgment, verification, and accountability as part of the work.</p></div></Reveal>
      </div>
    </div><footer className="text-caption text-secondary"><span>Applied Ethical AI</span><span>Course introduction</span></footer>
  </div>;
}
