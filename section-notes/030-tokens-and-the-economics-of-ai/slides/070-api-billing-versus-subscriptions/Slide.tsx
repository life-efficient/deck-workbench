import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "API billing versus subscriptions",
  "bullets": [
    "API usage is generally billed according to model usage and is separate from ChatGPT or agent-product subscriptions.",
    "A subscription is a bundled product with usage limits and should not be described as a literal prepaid bucket of API tokens.",
    "Heavy users can nevertheless receive a very large effective discount compared with pricing equivalent usage at API rates.",
    "Harry's cited anecdotal case study",
    "a friend estimated using roughly one billion tokens per week",
    "the equivalent usage under the relevant model and token-mix assumptions was estimated at roughly US$4,000 per week"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
