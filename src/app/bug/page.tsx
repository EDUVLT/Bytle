import type { Metadata } from "next";
import { BugGame } from "@/components/game/bug-game";

export const metadata: Metadata = {
  title: "Encuentra el bug",
  description: "Un programa con un error. Señala la línea culpable.",
};

export default function Page() {
  return <BugGame />;
}
