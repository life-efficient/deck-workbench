import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "APIs as the direct route into software",
  "bullets": [
    "An API gives software a structured way to request data or actions from another system.",
    "APIs let agents interact directly with applications rather than imitating human button clicks.",
    "Compared with graphical computer use, APIs are generally",
    "faster",
    "more precise",
    "easier to validate"
  ],
  "sectionTitle": "How Agents Act and Use Computers"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
