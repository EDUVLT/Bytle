import { describe, expect, it } from "vitest";
import { LANGUAGES, languageById } from "@/data/languages";
import {
  BLANK,
  BUG_PUZZLES,
  COMPLETE_PUZZLES,
  LANGUAGE_PUZZLES,
  OUTPUT_PUZZLES,
} from "@/data/puzzles";
import {
  compareLanguages,
  dayNumber,
  msUntilNextDay,
  pickDaily,
  scoreChars,
  visibleLines,
  warmth,
} from "./engine";
import { applyResult, emptyStats } from "./storage";

describe("dayNumber", () => {
  it("empieza en 1 el 17 de diciembre de 2026, medianoche de Lima", () => {
    expect(dayNumber(Date.UTC(2026, 11, 17, 5))).toBe(1);
    expect(dayNumber(Date.UTC(2026, 11, 17, 4, 59))).toBe(0);
    expect(dayNumber(Date.UTC(2026, 11, 18, 5))).toBe(2);
  });

  it("calcula cuánto falta para el siguiente reto", () => {
    expect(msUntilNextDay(Date.UTC(2026, 11, 17, 5))).toBe(24 * 3600 * 1000);
    expect(msUntilNextDay(Date.UTC(2026, 11, 18, 4))).toBe(3600 * 1000);
  });
});

describe("pickDaily", () => {
  const bank = ["a", "b", "c", "d", "e"];

  it("es determinista", () => {
    expect(pickDaily(bank, "x", 7)).toBe(pickDaily(bank, "x", 7));
  });

  it("no repite dentro de una vuelta del banco", () => {
    const vuelta = [1, 2, 3, 4, 5].map((d) => pickDaily(bank, "x", d));
    expect(new Set(vuelta).size).toBe(bank.length);
  });
});

describe("scoreChars", () => {
  it("marca aciertos, presentes y ausentes", () => {
    expect(scoreChars("fetch", "fetch")).toEqual(Array(5).fill("correct"));
    expect(scoreChars("tfxch", "fetch")).toEqual([
      "present",
      "present",
      "absent",
      "correct",
      "correct",
    ]);
  });

  it("no marca de más una letra repetida", () => {
    // «grid» tiene una sola r y ya la usa la que está en su lugar: la otra queda ausente.
    expect(scoreChars("rrxx", "grid")).toEqual([
      "absent",
      "correct",
      "absent",
      "absent",
    ]);
    // Sin la r en su lugar, solo la primera r cuenta como presente.
    expect(scoreChars("rxrx", "abcr")).toEqual([
      "present",
      "absent",
      "absent",
      "absent",
    ]);
  });
});

describe("compareLanguages", () => {
  it("todo verde con el mismo lenguaje", () => {
    const py = languageById("python");
    const f = compareLanguages(py, py);
    expect(f.paradigms).toBe("correct");
    expect(f.year).toEqual({ mark: "correct", direction: null });
  });

  it("paradigmas en común son parciales y el año indica dirección", () => {
    const f = compareLanguages(languageById("c"), languageById("rust"));
    expect(f.paradigms).toBe("partial");
    expect(f.memory).toBe("absent");
    expect(f.year.direction).toBe("higher");
  });
});

it("visibleLines revela una línea por intento fallido", () => {
  expect(visibleLines(8, 0, false)).toBe(2);
  expect(visibleLines(8, 3, false)).toBe(5);
  expect(visibleLines(8, 0, true)).toBe(8);
});

it("warmth mide la distancia a la línea del bug", () => {
  expect(warmth(5, 5)).toBe("exact");
  expect(warmth(4, 5)).toBe("hot");
  expect(warmth(8, 5)).toBe("warm");
  expect(warmth(1, 9)).toBe("cold");
});

describe("applyResult", () => {
  it("suma racha en días seguidos y no cuenta doble el mismo día", () => {
    let s = applyResult(emptyStats(6), 1, true, 3);
    s = applyResult(s, 2, true, 1);
    expect(s.streak).toBe(2);
    expect(applyResult(s, 2, true, 1)).toBe(s);
    s = applyResult(s, 4, true, 2);
    expect(s.streak).toBe(1);
    expect(s.maxStreak).toBe(2);
    expect(s.dist).toEqual([1, 1, 1, 0, 0, 0]);
  });

  it("perder corta la racha", () => {
    const s = applyResult(applyResult(emptyStats(6), 1, true, 2), 2, false, 6);
    expect(s.streak).toBe(0);
    expect(s.played).toBe(2);
  });
});

describe("banco de retos", () => {
  const all = [
    ...LANGUAGE_PUZZLES,
    ...COMPLETE_PUZZLES,
    ...OUTPUT_PUZZLES,
    ...BUG_PUZZLES,
  ];

  it("los ids son únicos", () => {
    expect(new Set(all.map((p) => p.id)).size).toBe(all.length);
  });

  it("cada reto de lenguaje apunta a un lenguaje de la lista", () => {
    const ids = new Set(LANGUAGES.map((l) => l.id));
    for (const p of LANGUAGE_PUZZLES) expect(ids.has(p.languageId)).toBe(true);
  });

  it("cada código para completar tiene un solo hueco", () => {
    for (const p of COMPLETE_PUZZLES) {
      expect(p.code.split(BLANK).length - 1, p.id).toBe(1);
    }
  });

  it("las respuestas de texto caben en una línea", () => {
    for (const p of [...COMPLETE_PUZZLES, ...OUTPUT_PUZZLES]) {
      expect(p.answer, p.id).not.toMatch(/\n/);
      expect(p.answer.length, p.id).toBeGreaterThan(0);
    }
  });

  it("la línea del bug existe", () => {
    for (const p of BUG_PUZZLES) {
      const lines = p.code.split("\n").length;
      expect(p.bugLine, p.id).toBeGreaterThanOrEqual(1);
      expect(p.bugLine, p.id).toBeLessThanOrEqual(lines);
    }
  });
});
