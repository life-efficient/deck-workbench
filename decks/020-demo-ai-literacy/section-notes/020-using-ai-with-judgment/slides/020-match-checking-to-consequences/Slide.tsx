import { LayersSlide, type SlideData } from "../../../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  kind: "content",
  title: "Match verification to the consequences",
  bullets: ["Low stakes: review", "Meaningful impact: verify", "High stakes: evidence, expertise, and oversight"],
  sectionTitle: "2 · Using AI with judgment",
};

export default function Slide() {
  return <LayersSlide
    section="2 · Using AI with judgment"
    title="Match verification to the consequences"
    layers={[
      { title: "Low stakes", body: "Drafting and exploration · review before use" },
      { title: "Meaningful impact", body: "Research and recommendations · verify claims and sources" },
      { title: "High stakes", body: "Rights, safety, health, or money · require evidence, expertise, and accountable oversight" },
    ]}
    packageLabel="More consequence → more verification"
  />;
}
