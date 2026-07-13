import { ContentSlide, type SlideData } from "../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  "kind": "content",
  "title": "End cost",
  "bullets": [
    "Compare total cost rather than only a provider's per-token price.",
    "Open-weight cost can include hardware or cloud utilization, engineering, operations, monitoring, maintenance, idle capacity, and upgrades.",
    "Managed API cost bundles much of that operational layer into a usage price.",
    "Self-hosting may be cheaper for some stable, high-volume, privacy-sensitive workloads; a managed API may be cheaper for variable or lower-volume workloads once operational costs are included.",
    "There is no universal winner: the answer depends on workload, required capability, privacy, scale, hardware utilization, and the team's ability to operate the system."
  ],
  "sectionTitle": "Open-Weight and Open-Source Models"
};

export default function Slide() { return <ContentSlide title={slideData.title} bullets={slideData.bullets!} sectionTitle={slideData.sectionTitle} />; }
