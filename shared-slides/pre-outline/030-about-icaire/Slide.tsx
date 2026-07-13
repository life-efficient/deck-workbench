import { Reveal, type SlideData } from "../../../app/components/SlideCanvas";

export const slideData: SlideData = { kind: "content", title: "About ICAIRE", kicker: "Course introduction", sectionTitle: "Course introduction" };

export default function AboutIcaire() {
  return <div className="slide-canvas bg-primary editorial-slide shared-icaire-slide">
    <div className="text-eyebrow text-accent">Course introduction</div><h2 className="editorial-title text-primary">About ICAIRE</h2>
    <div className="shared-icaire-layout">
      <Reveal step={1}><div className="shared-icaire-name"><strong>ICAIRE</strong><span>International Center for AI Research and Ethics</span></div></Reveal>
      <div className="shared-icaire-pillars">
        <Reveal step={2}><div><strong>Research</strong><span>Advance knowledge about AI and its implications.</span></div></Reveal>
        <Reveal step={3}><div><strong>Education</strong><span>Build practical understanding and responsible capability.</span></div></Reveal>
        <Reveal step={4}><div><strong>Collaboration</strong><span>Connect people and institutions working toward responsible AI.</span></div></Reveal>
      </div>
    </div><footer className="text-caption text-secondary"><span>Applied Ethical AI</span><span>Course introduction</span></footer>
  </div>;
}
