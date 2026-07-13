import type { Metadata } from "next";
import { DeckWorkbench } from "./components/DeckWorkbench";

export const metadata: Metadata = {
  title: "AI Teaching Deck Workbench",
  description: "A file-backed workspace for turning the canonical AI teaching agenda into slides.",
};

export default function Home() {
  return <DeckWorkbench />;
}
