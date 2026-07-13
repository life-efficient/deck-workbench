import type { Metadata } from "next";
import { DeckWorkbench } from "./components/DeckWorkbench";

export const metadata: Metadata = {
  title: "React Deck Workbench",
  description: "A file-backed workspace for turning multiple canonical outlines into React slide decks.",
};

export default function Home() {
  return <DeckWorkbench />;
}
