"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { dayNumber, msUntilNextDay, pickDaily } from "./engine";
import {
  loadGame,
  loadStats,
  type ModeSlug,
  recordResult,
  type Stats,
  type Status,
  saveGame,
} from "./storage";

const noopSubscribe = () => () => {};

/** Número del reto de hoy. Es `null` en el servidor: el día depende del reloj del jugador. */
export function useToday(): number | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => dayNumber(Date.now()),
    () => null,
  );
}

function subscribeSecond(callback: () => void) {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

/** Cuenta regresiva hasta el próximo reto, en formato HH:MM:SS. */
export function useCountdown(): string {
  return useSyncExternalStore(
    subscribeSecond,
    () => {
      const total = Math.floor(msUntilNextDay(Date.now()) / 1000);
      const h = Math.floor(total / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = total % 60;
      return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
    },
    () => "",
  );
}

interface Options<P> {
  mode: ModeSlug;
  bank: readonly P[];
  attempts: number;
  isWin: (guess: string, puzzle: P) => boolean;
}

/**
 * Estado de una partida: el reto del día (guardado en el navegador) o uno de práctica
 * (en memoria, no cuenta para las estadísticas).
 */
export function useGame<P extends { id: string }>({
  mode,
  bank,
  attempts,
  isWin,
}: Options<P>) {
  const day = useToday();
  const daily = day === null ? null : pickDaily(bank, mode, day);
  const dailyId = daily?.id ?? null;

  const [dailyGuesses, setDailyGuesses] = useState<string[] | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [practice, setPractice] = useState<P | null>(null);
  const [practiceGuesses, setPracticeGuesses] = useState<string[]>([]);

  useEffect(() => {
    if (day === null || dailyId === null) return;
    setDailyGuesses(loadGame(mode, day, dailyId)?.guesses ?? []);
    setStats(loadStats(mode, attempts));
  }, [mode, day, dailyId, attempts]);

  const puzzle = practice ?? daily;
  const guesses = practice ? practiceGuesses : dailyGuesses;
  const ready = puzzle !== null && guesses !== null;

  const statusOf = (list: string[], p: P): Status =>
    list.some((g) => isWin(g, p))
      ? "won"
      : list.length >= attempts
        ? "lost"
        : "playing";

  const status: Status = ready ? statusOf(guesses, puzzle) : "playing";

  function submit(guess: string) {
    if (!ready || status !== "playing") return;
    const next = [...guesses, guess];
    if (practice) {
      setPracticeGuesses(next);
      return;
    }
    if (day === null || !daily) return;
    const nextStatus = statusOf(next, daily);
    setDailyGuesses(next);
    saveGame(mode, {
      day,
      puzzleId: daily.id,
      guesses: next,
      status: nextStatus,
    });
    if (nextStatus !== "playing") {
      setStats(
        recordResult(mode, attempts, day, nextStatus === "won", next.length),
      );
    }
  }

  function startPractice() {
    const pool = bank.filter((p) => p.id !== puzzle?.id);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? bank[0];
    setPractice(pick);
    setPracticeGuesses([]);
  }

  function backToDaily() {
    setPractice(null);
    setPracticeGuesses([]);
  }

  return {
    ready,
    day,
    puzzle,
    guesses: guesses ?? [],
    status,
    stats,
    attempts,
    isPractice: practice !== null,
    submit,
    startPractice,
    backToDaily,
  };
}

export type GameState<P extends { id: string }> = ReturnType<typeof useGame<P>>;
