import { DeckWorkbench } from "../../components/DeckWorkbench";

export default async function DeckPage({ params }: { params: Promise<{ deck: string }> }) {
  const { deck } = await params;
  return <DeckWorkbench initialDeckFolder={deck} />;
}
