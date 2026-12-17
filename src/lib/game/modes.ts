import { BUG_ATTEMPTS, MAX_ATTEMPTS } from "./engine";
import type { ModeSlug } from "./storage";

export interface ModeInfo {
  slug: ModeSlug;
  title: string;
  /** Una línea para la portada. */
  pitch: string;
  /** Instrucciones cortas, encima del tablero. */
  rules: string;
  attempts: number;
}

export const MODES: ModeInfo[] = [
  {
    slug: "lenguaje",
    title: "Adivina el lenguaje",
    pitch: "Lee un fragmento de código y di en qué lenguaje está.",
    rules:
      "Ves dos líneas; cada intento fallido muestra una más. Cada intento compara paradigma, tipado, ejecución, memoria, sintaxis y año con el lenguaje oculto.",
    attempts: MAX_ATTEMPTS,
  },
  {
    slug: "completa",
    title: "Completa el script",
    pitch: "Falta una palabra clave, función o comando. ¿Cuál es?",
    rules:
      "Escribe lo que va en el hueco. Cada carácter se marca: en su lugar, en otra posición o no está. Se distinguen mayúsculas.",
    attempts: MAX_ATTEMPTS,
  },
  {
    slug: "salida",
    title: "¿Qué imprime?",
    pitch: "Ejecuta el programa en tu cabeza y escribe la salida exacta.",
    rules:
      "Escribe la salida tal cual, con espacios y signos. Las casillas te dicen cuántos caracteres tiene y cada carácter se marca como en Completa el script.",
    attempts: MAX_ATTEMPTS,
  },
  {
    slug: "bug",
    title: "Encuentra el bug",
    pitch: "Un programa con un error. Señala la línea culpable.",
    rules:
      "Toca la línea con el error. Si fallas, te decimos si estás cerca (a una línea), tibio (a dos o tres) o lejos.",
    attempts: BUG_ATTEMPTS,
  },
];

export function modeInfo(slug: ModeSlug): ModeInfo {
  const found = MODES.find((m) => m.slug === slug);
  if (!found) throw new Error(`Modo desconocido: ${slug}`);
  return found;
}
