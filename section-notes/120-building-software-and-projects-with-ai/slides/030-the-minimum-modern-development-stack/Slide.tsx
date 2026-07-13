import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "The minimum modern development stack",
  "bullets": [
    "Files and folders: store code, configuration, assets, data, and documentation.",
    "Dependencies and package managers: reuse and manage external libraries.",
    "Front end: the interface the user sees and interacts with.",
    "Back end: server-side logic, data access, authentication, and integrations.",
    "Database: structured persistent storage an application can query and update.",
    "API: the contract connecting models, applications, databases, and services."
  ],
  "sectionTitle": "Building Software and Projects with AI"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
