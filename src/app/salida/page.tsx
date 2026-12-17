import type { Metadata } from "next";
import { CharGame } from "@/components/game/char-game";

export const metadata: Metadata = {
  title: "¿Qué imprime?",
  description: "Ejecuta el programa en tu cabeza y escribe la salida exacta.",
};

export default function Page() {
  return <CharGame variant="salida" />;
}
