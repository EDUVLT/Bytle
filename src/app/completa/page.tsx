import type { Metadata } from "next";
import { CharGame } from "@/components/game/char-game";

export const metadata: Metadata = {
  title: "Completa el script",
  description: "Falta una palabra clave, función o comando. ¿Cuál es?",
};

export default function Page() {
  return <CharGame variant="completa" />;
}
