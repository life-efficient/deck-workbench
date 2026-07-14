"use client";

import { cloneElement, createContext, isValidElement, useContext, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";

export type SlideData = { kind: "section" | "content"; title: string; kicker?: string; bullets?: string[]; sectionTitle: string };

type PlaybackState = { enabled: boolean; step: number; reportStep: (step: number) => void };
const PlaybackContext = createContext<PlaybackState>({ enabled: false, step: Number.POSITIVE_INFINITY, reportStep: () => {} });

export function SlidePlayback({ enabled, step, onMaxStepChange, children }: { enabled: boolean; step: number; onMaxStepChange: (step: number) => void; children: ReactNode }) {
  return <PlaybackContext.Provider value={{ enabled, step, reportStep: onMaxStepChange }}>{children}</PlaybackContext.Provider>;
}

/** Preserve layout while revealing any slide element at a numbered build step. */
export function Reveal({ step, children }: { step: number; children: ReactElement<{ className?: string; "aria-hidden"?: boolean }> }) {
  const playback = useContext(PlaybackContext);
  useEffect(() => { if (playback.enabled) playback.reportStep(step); }, [playback.enabled, playback.reportStep, step]);
  const visible = !playback.enabled || playback.step >= step;
  if (!isValidElement(children)) return children;
  return cloneElement(children, {
    className: `${children.props.className ?? ""} reveal-fragment ${visible ? "is-visible" : "is-hidden"}`.trim(),
    "aria-hidden": !visible,
  });
}

export function SectionSlide({ title, kicker }: { title: string; kicker: string }) {
  return <div className="slide-canvas bg-primary"><div className="text-eyebrow text-accent">{kicker}</div><h1 className="text-h1 text-primary">{title}</h1><div className="accent-rule" /><footer className="text-caption text-secondary"><span>Canonical AI Teaching Agenda</span><span>{kicker}</span></footer></div>;
}

export function ContentSlide({ title, bullets, sectionTitle }: { title: string; bullets: string[]; sectionTitle: string }) {
  return <div className="slide-canvas bg-primary"><div className="text-eyebrow text-accent">{sectionTitle}</div><h2 className="text-h2 text-primary">{title}</h2><ul className="text-b2 text-primary">{bullets.slice(0, 6).map((bullet, index) => <Reveal step={index + 1} key={index}><li>{bullet}</li></Reveal>)}</ul><footer className="text-caption text-secondary"><span>Canonical AI Teaching Agenda</span><span>{sectionTitle}</span></footer></div>;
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

export function DefinitionSlide({ section, title, definition, note }: { section: string; title: string; definition: string; note?: string }) {
  return <Frame section={section} title={title} className="definition-layout"><div className="definition-body"><p>{definition}</p>{note && <small>{note}</small>}</div></Frame>;
}

export function ArtificialIntelligenceSlide({ section, title, softwareExamples, aiExamples }: { section: string; title: string; softwareExamples: string[]; aiExamples: string[] }) {
  return <Frame section={section} title={title} className="ai-definition-layout"><div className="ai-definition-rows"><Reveal step={1}><section className="ai-definition-row software-row"><div className="ai-definition-copy"><span>Conventional software</span><p>For many tasks, we can write <strong>step-by-step instructions as code</strong>.</p><small>This is what software has been good at for decades.</small></div><div className="ai-example-grid software-examples">{softwareExamples.map(example => <div key={example}>{example}</div>)}</div></section></Reveal><Reveal step={2}><section className="ai-definition-row intelligence-row"><div className="ai-definition-copy"><span>Artificial intelligence</span><p>AI gets computers to perform tasks where it is <strong>difficult to write the step-by-step rules for how humans do them</strong>.</p></div><div className="ai-example-grid intelligence-examples">{aiExamples.map(example => <div key={example}>{example}</div>)}</div></section></Reveal></div></Frame>;
}

export function MachineLearningDefinitionSlide({ section, title, nonLearning, approaches, capabilities }: { section: string; title: string; nonLearning: { title: string; example: string }[]; approaches: string[]; capabilities: string[] }) {
  return <Frame section={section} title={title} className="ml-definition-layout"><div className="ml-definition-body"><Reveal step={1}><section className="ml-nonlearning"><div><span>Not all AI learns from data</span><p>Some approaches use rules, search, heuristics or constraints designed directly by people.</p></div><div className="ml-nonlearning-grid">{nonLearning.map(item => <div key={item.title}><strong>{item.title}</strong><small>{item.example}</small></div>)}</div></section></Reveal><Reveal step={2}><section className="ml-learning"><p className="ml-definition-statement">Most of the systems behind today’s major AI advances <strong>learn from data</strong>. We call this approach <strong>machine learning</strong>.</p><div className="ml-learning-columns"><div><h3>Approaches and architectures</h3><div>{approaches.map(item => <span key={item}>{item}</span>)}</div></div><div><h3>What they learn to do</h3><div>{capabilities.map(item => <span key={item}>{item}</span>)}</div></div></div></section></Reveal></div></Frame>;
}

export function ProcessSlide({ section, title, steps, note }: { section: string; title: string; steps: string[]; note?: string }) {
  return <Frame section={section} title={title} className="process-layout"><div className="layout-center"><div className="process-row">{steps.map((step, index) => <Reveal step={index + 1} key={step}><div className="process-step"><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></div></Reveal>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</div></Frame>;
}

export function ComparisonSlide({ section, title, left, right, note }: { section: string; title: string; left: { title: string; items: string[] }; right: { title: string; items: string[] }; note?: string }) {
  return <Frame section={section} title={title} className="comparison-layout"><div className="layout-center"><div className="comparison-grid"><Reveal step={1}><div><h3>{left.title}</h3>{left.items.map(item => <p key={item}>{item}</p>)}</div></Reveal><Reveal step={2}><div><h3>{right.title}</h3>{right.items.map(item => <p key={item}>{item}</p>)}</div></Reveal></div>{note && <p className="layout-note text-secondary">{note}</p>}</div></Frame>;
}

export const MODERN_AI_STACK = ["Artificial intelligence", "Machine learning", "Neural networks", "Deep learning", "Transformers", "Large language models", "Agents", "Harnesses"];

export function StackSlide({ section, title, layers, allLayers = layers, rail, reveal = true }: { section: string; title: string; layers: string[]; allLayers?: string[]; rail?: string; reveal?: boolean }) {
  const active = new Set(layers);
  const layer = (name: string, index: number) => <div key={name} className={active.has(name) ? "is-discussed" : "is-future"} style={{ width: `${92 - index * (58 / Math.max(1, allLayers.length - 1))}%` }}><span>{name}</span></div>;
  return <Frame section={section} title={title} className="stack-layout"><div className="stack-wrap"><div className="stack-layers">{allLayers.map((name, index) => reveal && active.has(name) ? <Reveal step={index + 1} key={name}>{layer(name, index)}</Reveal> : layer(name, index))}</div>{rail && <aside><div className="stack-arrow" aria-hidden="true"><div className="stack-arrow-head" /><div className="stack-arrow-shaft" /></div><span>{rail}</span></aside>}</div></Frame>;
}

export function GridSlide({ section, title, items, note }: { section: string; title: string; items: { title: string; body: string }[]; note?: string }) {
  return <Frame section={section} title={title} className="grid-layout"><div className="layout-center"><div className="idea-grid">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><div><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></div></Reveal>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</div></Frame>;
}

export function EthicalPrinciplesSlide({ section, title, lead, principles }: { section: string; title: string; lead: string; principles: { title: string; body: string }[] }) {
  return <Frame section={section} title={title} className="ethical-principles-layout"><div className="layout-center"><p className="ethical-principles-lead">{lead}</p><div className="ethical-principles-grid">{principles.map((principle, index) => <Reveal step={index + 1} key={principle.title}><div><span>{String(index + 1).padStart(2, "0")}</span><h3>{principle.title}</h3><p>{principle.body}</p></div></Reveal>)}</div></div></Frame>;
}

export function ModelExamplesSlide({ section, title, models }: { section: string; title: string; models: string[] }) {
  return <Frame section={section} title={title} className="model-examples-layout"><div className="model-cloud">{models.map(model => <div key={model}>{model}</div>)}</div></Frame>;
}

export function ModelDefinitionSlide({ section, title, statement, examples }: { section: string; title: string; statement: string; examples: { input: string; output: string }[] }) {
  return <Frame section={section} title={title} className="model-definition-layout"><div className="model-definition-body"><p className="model-definition-statement">{statement}</p><p className="model-example-intro">Here are some examples you’re probably familiar with</p><div className="model-example-table"><div className="model-table-head"><span>Input</span><b>→</b><span>Output</span></div>{examples.map((example, index) => <Reveal step={index + 1} key={`${example.input}-${example.output}`}><div className="model-table-row"><span>{example.input}</span><b>→</b><strong>{example.output}</strong></div></Reveal>)}</div></div></Frame>;
}

export function AgentDefinitionSlide({ section, title, points }: { section: string; title: string; points: { text: string; nested?: boolean }[] }) {
  return <Frame section={section} title={title} className="agent-definition-layout"><div className="agent-definition-body"><p className="agent-lead">You have an agent when:</p><ul>{points.map((point, index) => <Reveal step={index + 1} key={point.text}><li className={point.nested ? "is-nested" : ""}>{point.text}</li></Reveal>)}</ul></div></Frame>;
}

export function HarnessDefinitionSlide({ section, title, products, items }: { section: string; title: string; products: { name: string; logo: string }[]; items: { title: string; body: string }[] }) {
  return <Frame section={section} title={title} className="harness-definition-layout"><div className="harness-product-strip">{products.map(product => <div key={product.name}><div className="harness-logo"><img src={product.logo} alt="" /></div><strong>{product.name}</strong></div>)}</div><p className="harness-lead">Harnesses support LLMs by doing the following things:</p><div className="idea-grid">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><div><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></div></Reveal>)}</div></Frame>;
}

export function LoopSlide({ section, title, center, steps, checkpoint }: { section: string; title: string; center: string; steps: string[]; checkpoint?: string }) {
  return <Frame section={section} title={title} className="loop-layout"><div className="loop-ring"><div className="loop-center">{center}</div>{steps.map((step, index) => <div className={`loop-node node-${index + 1}`} key={step}><span>{index + 1}</span>{step}</div>)}</div>{checkpoint && <div className="checkpoint">{checkpoint}</div>}</Frame>;
}

export function TimelineSlide({ section, title, events }: { section: string; title: string; events: { date: string; title: string; detail: string }[] }) {
  return <Frame section={section} title={title} className="timeline-layout"><div className="timeline">{events.map((event, index) => <Reveal step={index + 1} key={`${event.date}-${event.title}`}><div className="timeline-event"><div className="timeline-card"><time>{event.date}</time><h3>{event.title}</h3><p>{event.detail}</p></div><i aria-hidden="true" /></div></Reveal>)}</div></Frame>;
}

export function StatSlide({ section, title, stat, label, breakdown, note }: { section: string; title: string; stat: string; label: string; breakdown: { value: string; label: string }[]; note?: string }) {
  return <Frame section={section} title={title} className="stat-layout"><div className="hero-stat"><strong>{stat}</strong><span>{label}</span></div><div className="stat-breakdown">{breakdown.map(item => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</Frame>;
}

export function LayersSlide({ section, title, layers, packageLabel }: { section: string; title: string; layers: { title: string; body: string }[]; packageLabel?: string }) {
  return <Frame section={section} title={title} className="layers-layout"><div className="layer-list">{layers.map((layer, index) => <Reveal step={index + 1} key={layer.title}><div><strong>{layer.title}</strong><span>{layer.body}</span></div></Reveal>)}</div>{packageLabel && <Reveal step={layers.length + 1}><div className="package-label">{packageLabel}</div></Reveal>}</Frame>;
}

export function RiskSlide({ section, title, levels, controls }: { section: string; title: string; levels: string[]; controls: string[] }) {
  return <Frame section={section} title={title} className="risk-layout"><div className="layout-center"><div className="risk-ladder">{levels.map((level, index) => <div key={level} style={{ width: `${42 + index * 14}%` }}><span>{level}</span></div>)}</div><div className="control-list">{controls.map(control => <span key={control}>{control}</span>)}</div></div></Frame>;
}

export function DecisionSlide({ section, title, prompt, branches }: { section: string; title: string; prompt: string; branches: { label: string; route: string; caution: string }[] }) {
  return <Frame section={section} title={title} className="decision-layout"><div className="layout-center"><div className="decision-prompt">{prompt}</div><div className="decision-branches">{branches.map((branch, index) => <Reveal step={index + 1} key={branch.label}><div><strong>{branch.label}</strong><span>{branch.route}</span><small>{branch.caution}</small></div></Reveal>)}</div></div></Frame>;
}
