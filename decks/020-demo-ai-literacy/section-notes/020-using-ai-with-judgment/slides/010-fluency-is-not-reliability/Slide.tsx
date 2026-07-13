import { ComparisonSlide, type SlideData } from "../../../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  kind: "content",
  title: "Fluency is not reliability",
  bullets: ["Clear", "Confident", "Plausible", "Accurate?", "Current?", "Supported?"],
  sectionTitle: "2 · Using AI with judgment",
};

export default function Slide() {
  return <ComparisonSlide
    section="2 · Using AI with judgment"
    title="Fluency is not reliability"
    left={{ title: "It may sound", items: ["Clear", "Confident", "Plausible"] }}
    right={{ title: "You still need to ask", items: ["Is it accurate?", "Is it current?", "Is it supported?"] }}
    note="A polished answer can still be wrong."
  />;
}
