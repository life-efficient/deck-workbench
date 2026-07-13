import type { ReactNode } from "react";

export type SlideData = { kind: "section" | "content"; title: string; kicker?: string; bullets?: string[]; sectionTitle: string };

export function SectionSlide({ title, kicker }: { title: string; kicker: string }) {
  return <div className="slide-canvas bg-primary"><div className="text-eyebrow text-accent">{kicker}</div><h1 className="text-h1 text-primary">{title}</h1><div className="accent-rule" /><footer className="text-caption text-secondary"><span>Canonical AI Teaching Agenda</span><span>{kicker}</span></footer></div>;
}

export function ContentSlide({ title, bullets, sectionTitle }: { title: string; bullets: string[]; sectionTitle: string }) {
  return <div className="slide-canvas bg-primary"><div className="text-eyebrow text-accent">{sectionTitle}</div><h2 className="text-h2 text-primary">{title}</h2><ul className="text-b2 text-primary">{bullets.slice(0, 6).map((bullet, index) => <li key={index}>{bullet}</li>)}</ul><footer className="text-caption text-secondary"><span>Canonical AI Teaching Agenda</span><span>{sectionTitle}</span></footer></div>;
}

export function SlideRatio({ children }: { children: ReactNode }) { return <div className="ratio-box"><div className="slide-scale">{children}</div></div>; }
