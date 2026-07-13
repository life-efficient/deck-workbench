import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Tokens and tokenization",
  "bullets": [
    "Models do not read and write whole human words directly; they process tokens.",
    "A token may be",
    "a whole short word",
    "part of a longer word",
    "punctuation",
    "a fragment of code"
  ],
  "sectionTitle": "Tokens and the Economics of AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
