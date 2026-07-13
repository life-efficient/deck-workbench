import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "Secrets and environment variables",
  "bullets": [
    "Secrets and environment variables: store credentials and environment-specific configuration"
  ],
  "sectionTitle": "Building Software and Projects with AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
