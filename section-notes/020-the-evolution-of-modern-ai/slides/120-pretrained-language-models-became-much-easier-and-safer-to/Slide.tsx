import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Pretrained language models became much easier and safer to…",
  "bullets": [
    "Pretrained language models became much easier and safer to use when post-training taught them to follow instructions and prefer more helpful responses"
  ],
  "sectionTitle": "The Evolution of Modern AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
