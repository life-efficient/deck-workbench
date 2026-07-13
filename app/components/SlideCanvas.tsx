import type { ReactNode } from "react";

export type SlideData = {
  kind: "section" | "content";
  title: string;
  kicker?: string;
  bullets?: string[];
  sectionTitle: string;
};

export function SectionSlide({ title, kicker }: { title: string; kicker: string }) {
  return <div className="slide-canvas">
    <div className="slide-kicker">{kicker}</div>
    <h1 className="slide-title">{title}</h1>
    <div className="slide-rule" />
    <div className="slide-footer"><span>Canonical AI Teaching Agenda</span><span>{kicker}</span></div>
  </div>;
}

export function ContentSlide({ title, bullets, sectionTitle }: { title: string; bullets: string[]; sectionTitle: string }) {
  return <div className="slide-canvas">
    <div className="slide-kicker">{sectionTitle}</div>
    <h2 className="slide-content-title">{title}</h2>
    <ul className="slide-bullets">{bullets.slice(0, 6).map((bullet, index) => <li key={index}>{bullet}</li>)}</ul>
    <div className="slide-footer"><span>Canonical AI Teaching Agenda</span><span>{sectionTitle}</span></div>
  </div>;
}

export function SlideRatio({ children }: { children: ReactNode }) {
  return <div className="ratio-box"><div className="slide-scale">{children}</div></div>;
}
