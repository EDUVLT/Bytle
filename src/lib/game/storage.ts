/**
 * Progreso de Bytle en el navegador. No hay cuentas ni servidor: la partida del día y las
 * estadísticas viven solo en `localStorage` de este dispositivo.
 */

export type ModeSlug = "lenguaje" | "completa" | "salida" | "bug";
export type Status = "playing" | "won" | "lost";

export interface SavedGame {
  day: number;
  puzzleId: string;
  guesses: string[];
  status: Status;
}

export interface Stats {
  played: number;
  won: number;
  streak: number;
  maxStreak: number;
  lastPlayedDay: number;
  lastWonDay: number;
  /** Partidas ganadas por número de intentos (índice 0 = al primer intento). */
  dist: number[];
}

const gameKey = (mode: ModeSlug) => `bytle:partida:${mode}`;
const statsKey = (mode: ModeSlug) => `bytle:stats:${mode}`;

export const emptyStats = (attempts: number): Stats => ({
  played: 0,
  won: 0,
  streak: 0,
  maxStreak: 0,
  lastPlayedDay: 0,
  lastWonDay: 0,
  dist: Array.from({ length: attempts }, () => 0),
});

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Modo privado o almacenamiento lleno: se juega igual, solo que no se guarda.
  }
}

/** Partida guardada de hoy, o `null` si es otro día u otro reto. */
export function loadGame(
  mode: ModeSlug,
  day: number,
  puzzleId: string,
): SavedGame | null {
  const saved = read<SavedGame>(gameKey(mode));
  return saved && saved.day === day && saved.puzzleId === puzzleId
    ? saved
    : null;
}

export function saveGame(mode: ModeSlug, game: SavedGame) {
  write(gameKey(mode), game);
}

export function loadStats(mode: ModeSlug, attempts: number): Stats {
  const saved = read<Stats>(statsKey(mode));
  if (!saved) return emptyStats(attempts);
  const dist = Array.from({ length: attempts }, (_, i) => saved.dist?.[i] ?? 0);
  return { ...emptyStats(attempts), ...saved, dist };
}

/** Suma el resultado de un día a las estadísticas. Llamarlo dos veces el mismo día no cuenta doble. */
export function applyResult(
  stats: Stats,
  day: number,
  won: boolean,
  attemptsUsed: number,
): Stats {
  if (stats.lastPlayedDay === day) return stats;
  const streak = won
    ? stats.lastWonDay === day - 1
      ? stats.streak + 1
      : 1
    : 0;
  const dist = [...stats.dist];
  if (won && attemptsUsed >= 1 && attemptsUsed <= dist.length) {
    dist[attemptsUsed - 1] += 1;
  }
  return {
    played: stats.played + 1,
    won: stats.won + (won ? 1 : 0),
    streak,
    maxStreak: Math.max(stats.maxStreak, streak),
    lastPlayedDay: day,
    lastWonDay: won ? day : stats.lastWonDay,
    dist,
  };
}

export function recordResult(
  mode: ModeSlug,
  attempts: number,
  day: number,
  won: boolean,
  attemptsUsed: number,
): Stats {
  const next = applyResult(loadStats(mode, attempts), day, won, attemptsUsed);
  write(statsKey(mode), next);
  return next;
}

/** Estado de hoy de un modo, para la portada. */
export function todayStatus(
  mode: ModeSlug,
  day: number,
): { status: Status; attempts: number } | null {
  const saved = read<SavedGame>(gameKey(mode));
  if (!saved || saved.day !== day) return null;
  return { status: saved.status, attempts: saved.guesses.length };
}
