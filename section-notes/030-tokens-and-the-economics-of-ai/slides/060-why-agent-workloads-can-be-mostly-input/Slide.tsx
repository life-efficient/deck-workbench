import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Why agent workloads can be mostly input",
  "bullets": [
    "A user may see a short final answer while the harness repeatedly supplies a large working context to the model.",
    "In Harry's cited real-world case study",
    "output represented approximately 0.5% of all tokens",
    "input represented approximately 99.5%",
    "the input-to-output ratio was therefore approximately 199:1, rather than 195:1",
    "approximately 90% of input tokens were cached"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
