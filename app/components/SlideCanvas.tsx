"use client";

import { cloneElement, createContext, isValidElement, useContext, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";

export type SlideData = { kind: "section" | "content"; title: string; kicker?: string; bullets?: string[]; sectionTitle: string };

type PlaybackState = { enabled: boolean; step: number; reportStep: (step: number) => void };
const PlaybackContext = createContext<PlaybackState>({ enabled: false, step: Number.POSITIVE_INFINITY, reportStep: () => {} });
const DeckIdentityContext = createContext("Presentation");

export function DeckIdentity({ title, children }: { title: string; children: ReactNode }) {
  return <DeckIdentityContext.Provider value={title}>{children}</DeckIdentityContext.Provider>;
}

export function SlidePlayback({ enabled, step, onMaxStepChange, children }: { enabled: boolean; step: number; onMaxStepChange: (step: number) => void; children: ReactNode }) {
  return <PlaybackContext.Provider value={{ enabled, step, reportStep: onMaxStepChange }}>{children}</PlaybackContext.Provider>;
}

/** Preserve layout while revealing any slide element at a numbered build step. */
export function Reveal({ step, children }: { step: number; children: ReactElement<{ className?: string; "aria-hidden"?: boolean }> }) {
  const { enabled, step: playbackStep, reportStep } = useContext(PlaybackContext);
  useEffect(() => { if (enabled) reportStep(step); }, [enabled, reportStep, step]);
  const visible = !enabled || playbackStep >= step;
  if (!isValidElement(children)) return children;
  return cloneElement(children, {
    className: `${children.props.className ?? ""} reveal-fragment ${visible ? "is-visible" : "is-hidden"}`.trim(),
    "aria-hidden": !visible,
  });
}

export function SectionSlide({ title, kicker }: { title: string; kicker: string }) {
  const deckTitle = useContext(DeckIdentityContext);
  return <div className="slide-canvas bg-primary"><div className="text-eyebrow text-accent">{kicker}</div><h1 className="text-h1 text-primary">{title}</h1><div className="accent-rule" /><footer className="text-caption text-secondary"><span>{deckTitle}</span><span>{kicker}</span></footer></div>;
}

export function ContentSlide({ title, bullets, sectionTitle }: { title: string; bullets: string[]; sectionTitle: string }) {
  const deckTitle = useContext(DeckIdentityContext);
  return <div className="slide-canvas bg-primary"><div className="text-eyebrow text-accent">{sectionTitle}</div><h2 className="text-h2 text-primary">{title}</h2><ul className="text-b2 text-primary">{bullets.slice(0, 6).map((bullet, index) => <Reveal step={index + 1} key={index}><li>{bullet}</li></Reveal>)}</ul><footer className="text-caption text-secondary"><span>{deckTitle}</span><span>{sectionTitle}</span></footer></div>;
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
  const deckTitle = useContext(DeckIdentityContext);
  return <div className={`slide-canvas bg-primary editorial-slide ${className}`}><div className="text-eyebrow text-accent">{section}</div><h2 className="editorial-title text-primary">{title}</h2>{children}<footer className="text-caption text-secondary"><span>{deckTitle}</span><span>{section}</span></footer></div>;
}

export function StatementSlide({ section, title, statement, note }: { section: string; title: string; statement: string; note?: string }) {
  return <Frame section={section} title={title} className="statement-layout"><blockquote>{statement}</blockquote>{note && <p className="statement-note text-secondary">{note}</p>}</Frame>;
}

export function DefinitionSlide({ section, title, definition, note }: { section: string; title: string; definition: string; note?: string }) {
  return <Frame section={section} title={title} className="definition-layout"><div className="definition-body"><p>{definition}</p>{note && <small>{note}</small>}</div></Frame>;
}

export function ProductIntroSlide({ section, title, product, image, statement }: { section: string; title: string; product: string; image: string; statement: string }) {
  return <Frame section={section} title={title} className="product-intro-layout"><div className="product-intro-body"><img className="product-screenshot" src={image} alt={`${product} work screen`} /><div className="product-intro-caption"><strong>{product}</strong><p>{statement}</p></div></div></Frame>;
}

export function ChallengeSlide({ section, number, action, instruction, prompt, link, warning, footnote }: { section: string; number: string; action: string; instruction: string; prompt?: string; link?: { label: string; href: string }; warning?: string; footnote?: string }) {
  return <Frame section={section} title="Practical challenge" className="challenge-layout"><div className="challenge-body"><div className="challenge-number">Challenge {number}</div><h3>{action}</h3><p>{instruction}</p>{link && <a className="challenge-link" href={link.href} target="_blank" rel="noreferrer">{link.label}<span aria-hidden="true"> ↗</span></a>}{prompt && <blockquote>{prompt}</blockquote>}{warning && <div className="challenge-warning"><strong>Restart if needed</strong><span>{warning}</span></div>}{footnote && <small>{footnote}</small>}</div></Frame>;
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

export function ComparisonSlide({ section, title, left, right, conclusion, note }: { section: string; title: string; left: { title: string; items: string[] }; right: { title: string; items: string[] }; conclusion?: string; note?: string }) {
  return <Frame section={section} title={title} className="comparison-layout"><div className="layout-center"><div className="comparison-grid"><Reveal step={1}><div><h3>{left.title}</h3>{left.items.map(item => <p key={item}>{item}</p>)}</div></Reveal><Reveal step={2}><div><h3>{right.title}</h3>{right.items.map(item => <p key={item}>{item}</p>)}</div></Reveal></div>{conclusion && <Reveal step={3}><p className="comparison-conclusion">{conclusion}</p></Reveal>}{note && <p className="layout-note text-secondary">{note}</p>}</div></Frame>;
}

export function BrowserLimitsSlide({ section, title, statement, items, conclusion }: { section: string; title: string; statement: string; items: string[]; conclusion: string }) {
  return <Frame section={section} title={title} className="browser-limits-layout"><div className="browser-limits-body"><Reveal step={1}><p className="browser-limits-statement">{statement}</p></Reveal><div className="browser-limits-list">{items.map((item, index) => <Reveal step={index + 2} key={item}><div><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></div></Reveal>)}</div><Reveal step={items.length + 2}><p className="browser-limits-conclusion">{conclusion}</p></Reveal></div></Frame>;
}

export const MODERN_AI_STACK = ["Artificial intelligence", "Models", "Machine learning", "Neural networks", "Deep learning", "Transformers", "Large language models", "Agents", "Harnesses"];

export function StackSlide({ section, title, layers, allLayers = layers, rail, reveal = true }: { section: string; title: string; layers: string[]; allLayers?: string[]; rail?: string; reveal?: boolean }) {
  const active = new Set(layers);
  const layer = (name: string, index: number) => <div key={name} className={active.has(name) ? "is-discussed" : "is-future"} style={{ width: `${92 - index * (58 / Math.max(1, allLayers.length - 1))}%` }}><span>{name}</span></div>;
  return <Frame section={section} title={title} className="stack-layout"><div className="stack-wrap"><div className="stack-layers">{allLayers.map((name, index) => reveal && active.has(name) ? <Reveal step={index + 1} key={name}>{layer(name, index)}</Reveal> : layer(name, index))}</div>{rail && <aside><div className="stack-arrow" aria-hidden="true"><div className="stack-arrow-head" /><div className="stack-arrow-shaft" /></div><span>{rail}</span></aside>}</div></Frame>;
}

export function GridSlide({ section, title, items, note }: { section: string; title: string; items: { title: string; body: string }[]; note?: string }) {
  return <Frame section={section} title={title} className="grid-layout"><div className="layout-center"><div className="idea-grid">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><div><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></div></Reveal>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</div></Frame>;
}

export function PersonalizationSlide({ section, title, image, imageAlt = "Personalization system prompt settings", secondaryImage, secondaryImageAlt = "Secondary settings screenshot", items }: { section: string; title: string; image?: string; imageAlt?: string; secondaryImage?: string; secondaryImageAlt?: string; items: { title: string; body: string }[] }) {
  return <Frame section={section} title={title} className="personalization-layout"><div className="personalization-body"><div className="personalization-visual">{image && secondaryImage ? <div className="personalization-image-pair"><img src={image} alt={imageAlt} /><img src={secondaryImage} alt={secondaryImageAlt} /></div> : image ? <img src={image} alt={imageAlt} /> : <div className="personalization-placeholder"><span>Screenshot</span><strong>Personalization system prompt</strong><small>Ready for the supplied interface capture</small></div>}</div><div className="personalization-guidelines">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><article><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></article></Reveal>)}</div></div></Frame>;
}

export function ModelSettingsSlide({ section, title, settings, note }: { section: string; title: string; settings: { title: string; body: string; image: string; imageAlt: string }[]; note: string }) {
  return <Frame section={section} title={title} className="model-settings-layout"><div className="model-settings-grid">{settings.map((setting, index) => <Reveal step={index + 1} key={setting.title}><article className="model-setting"><div className="model-setting-visual"><img src={setting.image} alt={setting.imageAlt} /></div><div className="model-setting-copy"><span>{String(index + 1).padStart(2, "0")}</span><h3>{setting.title}</h3><p>{setting.body}</p></div></article></Reveal>)}</div><p className="model-settings-note text-secondary">{note}</p></Frame>;
}

export function ModelChoiceSlide({ section, title, lead, points, image, imageAlt, source }: { section: string; title: string; lead: string; points: string[]; image: string; imageAlt: string; source: string }) {
  return <Frame section={section} title={title} className="model-choice-layout"><div className="model-choice-body"><aside className="model-choice-context"><p className="model-choice-lead">{lead}</p><div className="model-choice-points">{points.map((point, index) => <div key={point}><span>{String(index + 1).padStart(2, "0")}</span><p>{point}</p></div>)}</div></aside><figure className="model-choice-figure"><img src={image} alt={imageAlt} /><figcaption>{source}</figcaption></figure></div></Frame>;
}

export function ConnectedAppsSlide({ section, title, apps, statement }: { section: string; title: string; apps: { title: string; prompt: string; icon: string; iconAlt: string }[]; statement: string }) {
  return <Frame section={section} title={title} className="connected-apps-layout"><div className="connected-apps-flow"><div className="connected-apps-grid">{apps.map((app, index) => <Reveal step={index + 1} key={app.title}><figure><div className="connected-app-icon"><img src={app.icon} alt={app.iconAlt} /></div><figcaption><h3>{app.title}</h3><blockquote>“{app.prompt}”</blockquote></figcaption></figure></Reveal>)}</div><Reveal step={apps.length + 1}><div className="connected-apps-interface"><small>Your AI</small><strong>{statement}</strong></div></Reveal></div></Frame>;
}

export function AutomationDefinitionSlide({ section, title, definition, items }: { section: string; title: string; definition: string; items: string[] }) {
  return <Frame section={section} title={title} className="automation-definition-layout"><div className="automation-definition-body"><p>{definition}</p><ul>{items.map((item, index) => <Reveal step={index + 1} key={item}><li>{item}</li></Reveal>)}</ul></div></Frame>;
}

export function DemonstrationSlide({ section, title, primary, alternatives, layout = "side-by-side" }: { section: string; title: string; primary: { kicker: string; title: string; description: string; prompt: string }; alternatives: { title: string; description: string; prompt: string }[]; layout?: "side-by-side" | "stacked" }) {
  return <Frame section={section} title={title} className={`demonstration-layout demonstration-layout-${layout}`}><div className="demonstration-body"><Reveal step={1}><article className="demonstration-primary"><span>{primary.kicker}</span><h3>{primary.title}</h3><p>{primary.description}</p><blockquote>{primary.prompt}</blockquote></article></Reveal><aside className="demonstration-alternatives"><div className="demonstration-label">Two more demonstrations</div>{alternatives.map((item, index) => <Reveal step={index + 2} key={item.title}><article><h3>{item.title}</h3><p>{item.description}</p><blockquote>{item.prompt}</blockquote></article></Reveal>)}</aside></div></Frame>;
}

export function DiscussionSlide({ eyebrow, title = "Questions and discussion", prompts, footer }: { eyebrow: string; title?: string; prompts: string[]; footer: string }) {
  const deckTitle = useContext(DeckIdentityContext);
  return <div className="slide-canvas bg-primary deck-cover deck-outro deck-discussion"><div className="cover-copy"><div className="text-eyebrow text-accent">{eyebrow}</div><h1 className="text-primary">{title}</h1><ul className="discussion-prompts">{prompts.map((prompt, index) => <Reveal step={index + 1} key={prompt}><li>{prompt}</li></Reveal>)}</ul></div><footer className="text-caption text-secondary"><span>{deckTitle}</span><span>{footer}</span></footer></div>;
}

export function SkillDefinitionSlide({ section, title, statement, visuals }: { section: string; title: string; statement: string; visuals: { label: string; image?: string }[] }) {
  return <Frame section={section} title={title} className="skill-definition-layout"><p className="skill-definition-lead">{statement}</p><div className="skill-definition-visuals">{visuals.map((visual, index) => <Reveal step={index + 1} key={visual.label}><figure>{visual.image ? <img src={visual.image} alt={visual.label} /> : <div className="skill-visual-placeholder"><span>Screenshot</span><strong>{visual.label}</strong><small>Ready for the supplied interface capture</small></div>}<figcaption>{visual.label}</figcaption></figure></Reveal>)}</div></Frame>;
}

export function ChecklistSlide({ section, title, items, note }: { section: string; title: string; items: { title: string; body: string }[]; note?: string }) {
  return <Frame section={section} title={title} className="checklist-layout"><div className="framework-checklist">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><article><span aria-hidden="true">✓</span><div><h3>{item.title}</h3><p>{item.body}</p></div></article></Reveal>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</Frame>;
}

export function EthicalPrinciplesSlide({ section, title, lead, principles }: { section: string; title: string; lead: string; principles: { title: string; body: string }[] }) {
  return <Frame section={section} title={title} className="ethical-principles-layout"><div className="layout-center"><p className="ethical-principles-lead">{lead}</p><div className="ethical-principles-grid">{principles.map((principle, index) => <Reveal step={index + 1} key={principle.title}><div><span>{String(index + 1).padStart(2, "0")}</span><h3>{principle.title}</h3><p>{principle.body}</p></div></Reveal>)}</div></div></Frame>;
}

export function ModelExamplesSlide({ section, title, models, href }: { section: string; title: string; models: { name: string; lab: string }[]; href?: string }) {
  return <Frame section={section} title={title} className="model-examples-layout"><div className="model-cloud">{models.map(model => <div key={model.name}><strong>{model.name}</strong><small>{model.lab}</small></div>)}</div>{href && <a className="model-reference-link" href={href} target="_blank" rel="noreferrer">Explore OpenAI’s current models <span aria-hidden="true">↗</span></a>}</Frame>;
}

function NetworkDiagram({ deep = false }: { deep?: boolean }) {
  const columns = deep ? [3, 5, 6, 6, 6, 5, 3] : [3, 4, 3];
  const points = columns.map((count, x) => Array.from({ length: count }, (_, y) => ({ x: 28 + x * (244 / (columns.length - 1)), y: 26 + y * (148 / Math.max(1, count - 1)) })));
  return <svg className="network-diagram" viewBox="0 0 300 200" role="img" aria-label={deep ? "A deep neural network with many processing layers" : "A shallow neural network with an input, hidden and output layer"}>
    {points.slice(0, -1).flatMap((column, index) => column.flatMap((from, fromIndex) => points[index + 1].map((to, toIndex) => <line key={`${index}-${fromIndex}-${toIndex}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />)))}
    {points.flatMap((column, index) => column.map((point, pointIndex) => <circle key={`${index}-${pointIndex}`} cx={point.x} cy={point.y} r={deep ? 5.5 : 8} />))}
  </svg>;
}

export function NeuralNetworkSlide({ section, title }: { section: string; title: string }) {
  return <Frame section={section} title={title} className="technical-definition-layout"><div className="technical-definition-copy"><p>Neural networks are a type of model that turn inputs into outputs by processing information <strong>layer by layer</strong>.</p><small>They are loosely inspired by connected neurons in the human brain—not a literal simulation of it.</small></div><div className="technical-diagram-card"><NetworkDiagram /><div className="diagram-labels"><span>Input</span><span>Processing layer</span><span>Output</span></div></div></Frame>;
}

export function DeepLearningSlide({ section, title }: { section: string; title: string }) {
  return <Frame section={section} title={title} className="technical-definition-layout"><div className="technical-definition-copy"><p>Deep learning is machine learning using neural networks with <strong>many processing layers</strong>.</p><small>More layers let the model build increasingly complex representations from the data.</small></div><div className="technical-diagram-card"><NetworkDiagram deep /><div className="diagram-labels"><span>Input</span><span>Many hidden layers</span><span>Output</span></div></div></Frame>;
}

export function TransformerDefinitionSlide({ section, title }: { section: string; title: string }) {
  return <Frame section={section} title={title} className="technical-definition-layout"><div className="technical-definition-copy"><p>A transformer is a neural-network architecture that uses <strong>attention</strong> to understand how parts of an input relate to one another.</p><small>Its parallel architecture made it practical to train the large language models we use today.</small></div><div className="transformer-diagram" role="img" aria-label="Simplified transformer architecture"><div className="transformer-flow input">Input tokens</div><div className="transformer-arrow">↑</div><div className="transformer-block"><strong>Feed-forward network</strong><span>Process each token</span></div><div className="transformer-arrow">↑</div><div className="transformer-block accent"><strong>Self-attention</strong><span>Connect relevant tokens</span></div><div className="transformer-arrow">↑</div><div className="transformer-flow">Token embeddings + position</div></div></Frame>;
}

export function ModelDefinitionSlide({ section, title, statement, examples }: { section: string; title: string; statement: string; examples: { input: string; output: string }[] }) {
  return <Frame section={section} title={title} className="model-definition-layout"><div className="model-definition-body"><p className="model-definition-statement">{statement}</p><p className="model-example-intro">Here are some examples you’re probably familiar with</p><div className="model-example-table"><div className="model-table-head"><span>Input</span><b>→</b><span>Output</span></div>{examples.map((example, index) => <Reveal step={index + 1} key={`${example.input}-${example.output}`}><div className="model-table-row"><span>{example.input}</span><b>→</b><strong>{example.output}</strong></div></Reveal>)}</div></div></Frame>;
}

export function AgentDefinitionSlide({ section, title, points }: { section: string; title: string; points: { text: string; nested?: boolean }[] }) {
  return <Frame section={section} title={title} className="agent-definition-layout"><div className="agent-definition-body"><p className="agent-lead">You have an agent when:</p><div className="agent-point-grid">{points.map((point, index) => <Reveal step={index + 1} key={point.text}><div className={point.nested ? "agent-point is-nested" : "agent-point is-primary"}><span>{String(index + 1).padStart(2, "0")}</span><strong>{point.text}</strong></div></Reveal>)}</div></div></Frame>;
}

export function HarnessDefinitionSlide({ section, title, products, items }: { section: string; title: string; products: { name: string; logo: string }[]; items: { title: string; body: string }[] }) {
  return <Frame section={section} title={title} className="harness-definition-layout"><div className="harness-definition-body"><div className="harness-product-strip">{products.map(product => <div key={product.name}><div className="harness-logo"><img src={product.logo} alt="" /></div><strong>{product.name}</strong></div>)}</div><p className="harness-lead">Harnesses support LLMs by doing the following things:</p><div className="idea-grid">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><div><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></div></Reveal>)}</div></div></Frame>;
}

export function LoopSlide({ section, title, center, steps, checkpoint }: { section: string; title: string; center: string; steps: string[]; checkpoint?: string }) {
  return <Frame section={section} title={title} className="loop-layout"><div className="loop-ring"><div className="loop-center">{center}</div>{steps.map((step, index) => <div className={`loop-node node-${index + 1}`} key={step}><span>{index + 1}</span>{step}</div>)}</div>{checkpoint && <div className="checkpoint">{checkpoint}</div>}</Frame>;
}

export function SkillImprovementFlowSlide({ section, title, steps, patience }: { section: string; title: string; steps: { define: string; use: string; notice: string; instruct: string; update: string }; patience: string }) {
  const card = (className: string, number: string, label: string, step: number) => <Reveal step={step}><article className={`skill-flow-card ${className}`}><span>{number}</span><strong>{label}</strong></article></Reveal>;
  return <Frame section={section} title={title} className="skill-improvement-flow-layout"><div className="skill-improvement-flow"><Reveal step={2}><div className="skill-flow-arrow arrow-define-use" aria-hidden="true">→</div></Reveal><Reveal step={3}><div className="skill-flow-arrow arrow-use-notice" aria-hidden="true">→</div></Reveal><Reveal step={4}><div className="skill-flow-arrow arrow-notice-instruct" aria-hidden="true">↓</div></Reveal><Reveal step={5}><div className="skill-flow-arrow arrow-instruct-update" aria-hidden="true">←</div></Reveal><Reveal step={5}><div className="skill-flow-arrow arrow-update-use" aria-hidden="true">↑</div></Reveal>{card("card-define", "01", steps.define, 1)}{card("card-use", "02", steps.use, 2)}{card("card-notice", "03", steps.notice, 3)}{card("card-instruct", "04", steps.instruct, 4)}{card("card-update", "05", steps.update, 5)}</div><Reveal step={6}><p className="skill-improvement-patience">{patience}</p></Reveal></Frame>;
}

export function TimelineSlide({ section, title, events }: { section: string; title: string; events: { date: string; title: string; detail: string }[] }) {
  return <Frame section={section} title={title} className="timeline-layout"><div className="timeline">{events.map((event, index) => <Reveal step={index + 1} key={`${event.date}-${event.title}`}><div className="timeline-event"><div className="timeline-card"><time>{event.date}</time><h3>{event.title}</h3><p>{event.detail}</p></div><i aria-hidden="true" /></div></Reveal>)}</div></Frame>;
}

export function StatSlide({ section, title, stat, label, breakdown, note }: { section: string; title: string; stat: string; label: string; breakdown: { value: string; label: string }[]; note?: string }) {
  return <Frame section={section} title={title} className="stat-layout"><div className="hero-stat"><strong>{stat}</strong><span>{label}</span></div><div className="stat-breakdown">{breakdown.map(item => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>{note && <p className="layout-note text-secondary">{note}</p>}</Frame>;
}

export function TokenizationSlide({ section, title, sentence, tokens }: { section: string; title: string; sentence: string; tokens: string[] }) {
  return <Frame section={section} title={title} className="tokenization-layout"><div className="tokenization-stage"><div className="token-source"><span>Text</span><p>{sentence}</p></div><div className="tokenization-arrow"><strong>Tokenization</strong><div><i /></div></div><div className="token-pieces"><span>What the model processes</span><div>{tokens.map(token => <b key={token}>{token}</b>)}</div></div></div><p className="token-definition">A token is a small unit of text that a model processes—not necessarily a whole word.</p></Frame>;
}

export function TokenImportanceSlide({ section, title, items }: { section: string; title: string; items: { title: string; body: string }[] }) {
  return <Frame section={section} title={title} className="token-importance-layout"><div className="token-importance-grid">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><div><h3>{item.title}</h3><p>{item.body}</p></div></Reveal>)}</div></Frame>;
}

export function TokenCostSlide({ section, title, lead, items }: { section: string; title: string; lead: string; items: { title: string; body: string }[] }) {
  return <Frame section={section} title={title} className="token-cost-layout"><p className="token-cost-lead">{lead}</p><div className="token-cost-grid">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><div><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></div></Reveal>)}</div></Frame>;
}

export function TokenTypesSlide({ section, title, items }: { section: string; title: string; items: { title: string; body: string; detail: string }[] }) {
  return <Frame section={section} title={title} className="token-types-layout"><div className="token-types-grid">{items.map((item, index) => <Reveal step={index + 1} key={item.title}><article><h3>{item.title}</h3><p>{item.body}</p><small>{item.detail}</small></article></Reveal>)}</div></Frame>;
}

export function TokenMixSlide({ section, title }: { section: string; title: string }) {
  return <Frame section={section} title={title} className="token-mix-layout"><div className="token-mix-body"><div className="token-mix-primary"><strong>99.5%</strong><span>Input tokens</span><small>The harness repeatedly supplies instructions, history, tools and working context.</small></div><div className="token-mix-secondary"><div><strong>90%</strong><span>of input was cached</span></div><div><strong>0.5%</strong><span>visible output</span></div><div><strong>199:1</strong><span>input to output</span></div></div><p>Illustrative real-world agent workload</p></div></Frame>;
}

export function PricingTableSlide({ section, title }: { section: string; title: string }) {
  return <Frame section={section} title={title} className="pricing-table-layout"><div className="pricing-table"><div className="pricing-head"><span>Token type</span><span>Price per 1M tokens</span><span>Why the rate differs</span></div>{[
    ["Uncached input", "$___", "New context the model must process"],
    ["Cached input", "$___", "Exact repeated prefix computation can be reused"],
    ["Output", "$___", "New tokens generated sequentially"],
  ].map((row, index) => <Reveal step={index + 1} key={row[0]}><div className="pricing-row"><strong>{row[0]}</strong><b>{row[1]}</b><span>{row[2]}</span></div></Reveal>)}</div><p>Prices differ by model and change over time. Always name the model and pricing date.</p></Frame>;
}

export function SubscriptionEconomicsSlide({ section, title }: { section: string; title: string }) {
  return <Frame section={section} title={title} className="subscription-layout"><div className="subscription-compare"><div><span>API</span><h3>Metered usage</h3><p>You pay according to the model and mix of input, cached-input and output tokens used.</p></div><div><span>Subscription</span><h3>Bundled product</h3><p>You pay a recurring price for access within product limits—not for a prepaid bucket of API tokens.</p></div></div><div className="subscription-case"><div><strong>≈1B</strong><span>tokens per week</span></div><i>→</i><div><strong>≈$4,000</strong><span>estimated API equivalent</span></div><i>→</i><div><strong>≈20×</strong><span>effective discount</span></div></div><small>Anecdotal case study. The result depends on the model, pricing date, token mix, plan and usage assumptions.</small></Frame>;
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
