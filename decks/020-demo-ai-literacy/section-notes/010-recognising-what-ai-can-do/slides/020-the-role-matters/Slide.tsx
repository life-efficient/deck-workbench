import { GridSlide, type SlideData } from "../../../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  kind: "content",
  title: "What role is the AI performing?",
  bullets: ["Assist", "Recommend", "Decide", "Consequences change with the role."],
  sectionTitle: "1 · Recognising what AI can do",
};

export default function Slide() {
  return <GridSlide
    section="1 · Recognising what AI can do"
    title="What role is the AI performing?"
    items={[
      { title: "Assist", body: "Help a person produce or understand something." },
      { title: "Recommend", body: "Rank options and influence what happens next." },
      { title: "Decide", body: "Determine an outcome with material consequences." },
    ]}
    note="The consequences change with the role assigned to the system."
  />;
}
