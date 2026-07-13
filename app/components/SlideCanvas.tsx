"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type SlideData = { kind: "section" | "content"; title: string; kicker?: string; bullets?: string[]; sectionTitle: string };

export function SectionSlide({ title, kicker }: { title: string; kicker: string }) {
  return <div className="slide-canvas bg-primary"><div className="text-eyebrow text-accent">{kicker}</div><h1 className="text-h1 text-primary">{title}</h1><div className="accent-rule" /><footer className="text-caption text-secondary"><span>Canonical AI Teaching Agenda</span><span>{kicker}</span></footer></div>;
}

export function ContentSlide({ title, bullets, sectionTitle }: { title: string; bullets: string[]; sectionTitle: string }) {
  return <div className="slide-canvas bg-primary"><div className="text-eyebrow text-accent">{sectionTitle}</div><h2 className="text-h2 text-primary">{title}</h2><ul className="text-b2 text-primary">{bullets.slice(0, 6).map((bullet, index) => <li key={index}>{bullet}</li>)}</ul><footer className="text-caption text-secondary"><span>Canonical AI Teaching Agenda</span><span>{sectionTitle}</span></footer></div>;
}

const SLIDE_WIDTH = 1600;
const SLIDE_HEIGHT = 900;

/**
 * Every slide is authored on one fixed 1600 x 900 coordinate system. The
 * viewport only scales that finished surface; it never causes the layout to
 * reflow. This keeps the stage, thumbnails and presentation view identical.
 */
export function SlideRatio({ children, className = "" }: { children: ReactNode; className?: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const resize = () => {
      const { width, height } = viewport.getBoundingClientRect();
      setScale(Math.min(width / SLIDE_WIDTH, height / SLIDE_HEIGHT));
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  return <div ref={viewportRef} className={`slide-viewport ${className}`}>
    <div
      className="slide-frame"
      style={{ width: SLIDE_WIDTH * scale, height: SLIDE_HEIGHT * scale }}
    >
      <div className="slide-fixed" style={{ transform: `scale(${scale})` }}>{children}</div>
    </div>
  </div>;
}

function Frame({ section, title, children, className = "" }: { section: string; title: string; children: ReactNode; className?: string }) {
  return <div className={`slide-canvas bg-primary editorial-slide ${className}`}><div className="text-eyebrow text-accent">{section}</div><h2 className="editorial-title text-primary">{title}</h2>{children}<footer className="text-caption text-secondary"><span>Applied Ethical AI</span><span>{section}</span></footer></div>;
}

export function StatementSlide({ section, title, statement, note }: { section: string; title: string; statement: string; note?: string }) {
  return <Frame section={section} title={title} className="statement-layout"><blockquote>{statement}</blockquote>{note && <p className="statement-note text-secondary">{note}</p>}</Frame>;
}

export function ProcessSlide({ section, title, steps, note }: { section: string; title: string; steps: string[]; note?: string }) {
  return <Frame section={section} title={title} className="process-layout"><div className="process-row">{steps.map((step, index) => <div className="process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></div>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</Frame>;
}

export function ComparisonSlide({ section, title, left, right, note }: { section: string; title: string; left: { title: string; items: string[] }; right: { title: string; items: string[] }; note?: string }) {
  return <Frame section={section} title={title} className="comparison-layout"><div className="comparison-grid"><div><h3>{left.title}</h3>{left.items.map(item => <p key={item}>{item}</p>)}</div><div><h3>{right.title}</h3>{right.items.map(item => <p key={item}>{item}</p>)}</div></div>{note && <p className="layout-note text-secondary">{note}</p>}</Frame>;
}

export function StackSlide({ section, title, layers, rail }: { section: string; title: string; layers: string[]; rail?: string }) {
  return <Frame section={section} title={title} className="stack-layout"><div className="stack-wrap"><div className="stack-layers">{layers.map((layer, index) => <div key={layer} style={{ width: `${96 - index * (42 / Math.max(1, layers.length - 1))}%` }}><span>{layer}</span></div>)}</div>{rail && <aside>{rail}</aside>}</div></Frame>;
}

export function GridSlide({ section, title, items, note }: { section: string; title: string; items: { title: string; body: string }[]; note?: string }) {
  return <Frame section={section} title={title} className="grid-layout"><div className="idea-grid">{items.map((item, index) => <div key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></div>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</Frame>;
}

export function LoopSlide({ section, title, center, steps, checkpoint }: { section: string; title: string; center: string; steps: string[]; checkpoint?: string }) {
  return <Frame section={section} title={title} className="loop-layout"><div className="loop-ring"><div className="loop-center">{center}</div>{steps.map((step, index) => <div className={`loop-node node-${index + 1}`} key={step}><span>{index + 1}</span>{step}</div>)}</div>{checkpoint && <div className="checkpoint">{checkpoint}</div>}</Frame>;
}

export function TimelineSlide({ section, title, events, branch }: { section: string; title: string; events: { date: string; title: string; detail: string }[]; branch?: string }) {
  return <Frame section={section} title={title} className="timeline-layout"><div className="timeline">{events.map(event => <div className="timeline-event" key={event.date}><time>{event.date}</time><h3>{event.title}</h3><p>{event.detail}</p></div>)}</div>{branch && <div className="timeline-branch">{branch}</div>}</Frame>;
}

export function StatSlide({ section, title, stat, label, breakdown, note }: { section: string; title: string; stat: string; label: string; breakdown: { value: string; label: string }[]; note?: string }) {
  return <Frame section={section} title={title} className="stat-layout"><div className="hero-stat"><strong>{stat}</strong><span>{label}</span></div><div className="stat-breakdown">{breakdown.map(item => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</Frame>;
}

export function LayersSlide({ section, title, layers, packageLabel }: { section: string; title: string; layers: { title: string; body: string }[]; packageLabel?: string }) {
  return <Frame section={section} title={title} className="layers-layout"><div className="layer-list">{layers.map(layer => <div key={layer.title}><strong>{layer.title}</strong><span>{layer.body}</span></div>)}</div>{packageLabel && <div className="package-label">{packageLabel}</div>}</Frame>;
}

export function RiskSlide({ section, title, levels, controls }: { section: string; title: string; levels: string[]; controls: string[] }) {
  return <Frame section={section} title={title} className="risk-layout"><div className="risk-ladder">{levels.map((level, index) => <div key={level} style={{ width: `${42 + index * 14}%` }}><span>{level}</span></div>)}</div><div className="control-list">{controls.map(control => <span key={control}>{control}</span>)}</div></Frame>;
}

export function DecisionSlide({ section, title, prompt, branches }: { section: string; title: string; prompt: string; branches: { label: string; route: string; caution: string }[] }) {
  return <Frame section={section} title={title} className="decision-layout"><div className="decision-prompt">{prompt}</div><div className="decision-branches">{branches.map(branch => <div key={branch.label}><strong>{branch.label}</strong><span>{branch.route}</span><small>{branch.caution}</small></div>)}</div></Frame>;
}
