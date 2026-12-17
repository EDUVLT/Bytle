/**
 * Lógica pura de Bytle: sin React, sin navegador. Todo lo que decide si un intento acierta
 * vive aquí para poder probarlo con Vitest.
 */

export const MAX_ATTEMPTS = 6;
export const BUG_ATTEMPTS = 3;

// ── Reto del día ──────────────────────────────────────────────────────────────────────

/** Día 1 de Bytle: 17 de diciembre de 2026 (hora de Lima). */
const EPOCH_UTC = Date.UTC(2026, 11, 17);
const LIMA_OFFSET_MS = -5 * 60 * 60 * 1000; // Perú no usa horario de verano.
const DAY_MS = 24 * 60 * 60 * 1000;

/** Número del reto diario (1, 2, 3…) para un instante dado, en hora de Lima. */
export function dayNumber(now: number): number {
  return Math.floor((now + LIMA_OFFSET_MS - EPOCH_UTC) / DAY_MS) + 1;
}

/** Milisegundos que faltan para el siguiente reto (medianoche en Lima). */
export function msUntilNextDay(now: number): number {
  const local = now + LIMA_OFFSET_MS - EPOCH_UTC;
  return DAY_MS - (((local % DAY_MS) + DAY_MS) % DAY_MS);
}

/** Generador pseudoaleatorio con semilla (mulberry32). */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(text: string): number {
  let h = 2166136261;
  for (const ch of text) {
    h ^= ch.codePointAt(0) ?? 0;
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Elige el reto de un día sin repetir hasta agotar el banco: cada vuelta completa del banco
 * usa una permutación distinta, fija para todos los jugadores.
 */
export function pickDaily<T>(bank: readonly T[], mode: string, day: number): T {
  const n = bank.length;
  const round = Math.floor((day - 1) / n);
  const order = bank.map((_, i) => i);
  const rand = mulberry32(hash(`${mode}:${round}`));
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const index = (((day - 1) % n) + n) % n;
  return bank[order[index]];
}

// ── Pistas letra a letra (Completa el script y ¿Qué imprime?) ─────────────────────────

export type Mark = "correct" | "present" | "absent";

/**
 * Pista estilo Wordle carácter a carácter. Respeta repeticiones: una letra repetida solo se
 * marca «presente» tantas veces como aparece en la respuesta.
 */
export function scoreChars(guess: string, answer: string): Mark[] {
  const g = [...guess];
  const a = [...answer];
  const marks: Mark[] = g.map(() => "absent");
  const left = new Map<string, number>();

  a.forEach((ch, i) => {
    if (g[i] === ch) marks[i] = "correct";
    else left.set(ch, (left.get(ch) ?? 0) + 1);
  });
  g.forEach((ch, i) => {
    if (marks[i] === "correct") return;
    const count = left.get(ch) ?? 0;
    if (count > 0) {
      marks[i] = "present";
      left.set(ch, count - 1);
    }
  });
  return marks;
}

/** Longitud visible de un texto (cuenta puntos de código, no unidades UTF-16). */
export function charLength(text: string): number {
  return [...text].length;
}

// ── Adivina el lenguaje ───────────────────────────────────────────────────────────────

export type Paradigm = "imperativo" | "objetos" | "funcional" | "declarativo";
export type Typing = "estático" | "dinámico";
export type Execution =
  | "compilado"
  | "máquina virtual"
  | "intérprete"
  | "JIT"
  | "transpilado";
export type Memory = "GC" | "manual" | "ownership" | "conteo de referencias";
export type Syntax = "llaves" | "indentación" | "end" | "ML";

export interface Language {
  id: string;
  name: string;
  year: number;
  paradigms: Paradigm[];
  typing: Typing;
  execution: Execution;
  memory: Memory;
  syntax: Syntax;
}

export type AttrMark = "correct" | "partial" | "absent";

export interface LanguageFeedback {
  paradigms: AttrMark;
  typing: AttrMark;
  execution: AttrMark;
  memory: AttrMark;
  syntax: AttrMark;
  year: { mark: AttrMark; direction: "higher" | "lower" | null };
}

const same = (a: unknown, b: unknown): AttrMark =>
  a === b ? "correct" : "absent";

/** Compara el lenguaje intentado con el de la respuesta, atributo por atributo. */
export function compareLanguages(
  guess: Language,
  answer: Language,
): LanguageFeedback {
  const shared = guess.paradigms.filter((p) => answer.paradigms.includes(p));
  const exact =
    shared.length === answer.paradigms.length &&
    shared.length === guess.paradigms.length;
  const diff = answer.year - guess.year;
  return {
    paradigms: exact ? "correct" : shared.length > 0 ? "partial" : "absent",
    typing: same(guess.typing, answer.typing),
    execution: same(guess.execution, answer.execution),
    memory: same(guess.memory, answer.memory),
    syntax: same(guess.syntax, answer.syntax),
    year: {
      mark: diff === 0 ? "correct" : Math.abs(diff) <= 5 ? "partial" : "absent",
      direction: diff > 0 ? "higher" : diff < 0 ? "lower" : null,
    },
  };
}

/** Líneas visibles del fragmento: empieza con 2 y cada intento fallido muestra una más. */
export function visibleLines(
  total: number,
  wrongGuesses: number,
  finished: boolean,
) {
  return finished ? total : Math.min(total, 2 + wrongGuesses);
}

// ── Encuentra el bug ──────────────────────────────────────────────────────────────────

export type Warmth = "exact" | "hot" | "warm" | "cold";

/** Qué tan cerca quedó la línea elegida de la línea con el error. */
export function warmth(picked: number, bugLine: number): Warmth {
  const d = Math.abs(picked - bugLine);
  if (d === 0) return "exact";
  if (d <= 1) return "hot";
  if (d <= 3) return "warm";
  return "cold";
}
