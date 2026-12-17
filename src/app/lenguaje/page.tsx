import type { Metadata } from "next";
import { LanguageGame } from "@/components/game/language-game";

export const metadata: Metadata = {
  title: "Adivina el lenguaje",
  description: "Un fragmento de código, seis intentos: ¿en qué lenguaje está?",
};

export default function Page() {
  return <LanguageGame />;
}
