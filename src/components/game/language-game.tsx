"use client";

import {
  ArrowDown,
  ArrowUp,
  Check,
  CornerDownLeft,
  Minus,
  X,
} from "lucide-react";
import { type FormEvent, type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { LANGUAGES, languageById, languageByName } from "@/data/languages";
import { LANGUAGE_PUZZLES } from "@/data/puzzles";
import {
  type AttrMark,
  compareLanguages,
  type Language,
  visibleLines,
} from "@/lib/game/engine";
import { modeInfo } from "@/lib/game/modes";
import { languageRows, shareText } from "@/lib/game/share";
import { useGame } from "@/lib/game/use-game";
import { cn } from "@/lib/utils";
import { CodeFrame, CodeLine } from "./board";
import { GameHeader, GameSkeleton, ResultPanel } from "./game-shell";

const COLUMNS = [
  "Lenguaje",
  "Paradigmas",
  "Tipado",
  "Ejecución",
  "Memoria",
  "Sintaxis",
  "Año",
];

const MARK_TEXT: Record<AttrMark, string> = {
  correct: "coincide",
  partial: "coincide en parte",
  absent: "no coincide",
};

function Cell({ mark, children }: { mark: AttrMark; children: ReactNode }) {
  const Icon = mark === "correct" ? Check : mark === "partial" ? Minus : X;
  return (
    <td
      className={cn(
        "tile-reveal border px-2 py-1.5 align-top text-xs",
        mark === "correct" && "border-success/40 bg-success/15",
        mark === "partial" && "border-highlight/50 bg-highlight-soft",
        mark === "absent" &&
          "border-transparent bg-muted text-muted-foreground",
      )}
    >
      <span className="flex items-start gap-1">
        <Icon aria-hidden="true" className="mt-px size-3.5 shrink-0" />
        <span>
          {children}
          <span className="sr-only">: {MARK_TEXT[mark]}</span>
        </span>
      </span>
    </td>
  );
}

function FeedbackRow({ guess, answer }: { guess: Language; answer: Language }) {
  const f = compareLanguages(guess, answer);
  const YearIcon =
    f.year.direction === "higher"
      ? ArrowUp
      : f.year.direction === "lower"
        ? ArrowDown
        : null;
  return (
    <tr>
      <th
        scope="row"
        className="border bg-card px-2 py-1.5 text-left text-sm font-semibold"
      >
        {guess.name}
      </th>
      <Cell mark={f.paradigms}>{guess.paradigms.join(", ")}</Cell>
      <Cell mark={f.typing}>{guess.typing}</Cell>
      <Cell mark={f.execution}>{guess.execution}</Cell>
      <Cell mark={f.memory}>{guess.memory}</Cell>
      <Cell mark={f.syntax}>{guess.syntax}</Cell>
      <Cell mark={f.year.mark}>
        <span className="inline-flex items-center gap-0.5 font-mono">
          {guess.year}
          {YearIcon && (
            <>
              <YearIcon aria-hidden="true" className="size-3.5" />
              <span className="sr-only">
                {f.year.direction === "higher"
                  ? ", es más nuevo"
                  : ", es más antiguo"}
              </span>
            </>
          )}
        </span>
      </Cell>
    </tr>
  );
}

export function LanguageGame() {
  const mode = modeInfo("lenguaje");
  const game = useGame({
    mode: "lenguaje",
    bank: LANGUAGE_PUZZLES,
    attempts: mode.attempts,
    isWin: (guess, p) => guess === p.languageId,
  });
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  const header = (
    <GameHeader mode={mode} day={game.day} isPractice={game.isPractice} />
  );
  if (!game.ready || !game.puzzle) {
    return (
      <div className="space-y-6">
        {header}
        <GameSkeleton />
      </div>
    );
  }

  const puzzle = game.puzzle;
  const answer = languageById(puzzle.languageId);
  const finished = game.status !== "playing";
  const lines = puzzle.code.split("\n");
  const wrong = game.guesses.filter((g) => g !== puzzle.languageId).length;
  const shown = visibleLines(lines.length, wrong, finished);
  const guessed = game.guesses.map(languageById);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const lang = languageByName(draft);
    if (!lang) {
      setError("Elige un lenguaje de la lista.");
      return;
    }
    if (game.guesses.includes(lang.id)) {
      setError(`Ya probaste ${lang.name}.`);
      return;
    }
    setError(null);
    game.submit(lang.id);
    setDraft("");
  }

  function startPractice() {
    setDraft("");
    setError(null);
    game.startPractice();
  }

  const share =
    game.day === null
      ? null
      : shareText({
          day: game.day,
          title: mode.title,
          won: game.status === "won",
          used: game.guesses.length,
          attempts: game.attempts,
          rows: languageRows(guessed.map((g) => compareLanguages(g, answer))),
          url:
            typeof location === "undefined"
              ? ""
              : `${location.origin}/lenguaje`,
        });

  return (
    <div className="space-y-6">
      {header}

      <CodeFrame
        label={finished ? answer.name : "¿?"}
        aside={
          !finished && (
            <span>
              {shown} de {lines.length} líneas
            </span>
          )
        }
      >
        {lines.map((line, i) => {
          const visible = i < shown;
          const indent = line.length - line.trimStart().length;
          return (
            <CodeLine key={`${puzzle.id}-${i}`} n={i + 1}>
              {visible ? (
                line
              ) : line.trim() ? (
                <>
                  {" ".repeat(indent)}
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 rounded-sm bg-muted align-middle"
                    style={{ width: `${line.trim().length}ch` }}
                  />
                  <span className="sr-only">línea oculta</span>
                </>
              ) : (
                " "
              )}
            </CodeLine>
          );
        })}
      </CodeFrame>

      {guessed.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] border-separate border-spacing-1">
            <caption className="sr-only">
              Tus intentos comparados con el lenguaje oculto
            </caption>
            <thead>
              <tr>
                {COLUMNS.map((c) => (
                  <th
                    key={c}
                    scope="col"
                    className="px-2 text-left text-xs font-medium text-muted-foreground"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guessed.map((g) => (
                <FeedbackRow key={g.id} guess={g} answer={answer} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!finished && (
        <form onSubmit={onSubmit} className="space-y-2">
          <label htmlFor="lenguaje" className="text-sm font-medium">
            ¿En qué lenguaje está?
          </label>
          <div className="flex gap-2">
            <input
              id="lenguaje"
              list="lenguajes"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setError(null);
              }}
              placeholder="Escribe y elige: Python, Rust, Go…"
              autoComplete="off"
              spellCheck={false}
              aria-invalid={error ? true : undefined}
              aria-describedby="lenguaje-ayuda"
              className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-card px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
            />
            <datalist id="lenguajes">
              {LANGUAGES.filter((l) => !game.guesses.includes(l.id)).map(
                (l) => (
                  <option key={l.id} value={l.name} />
                ),
              )}
            </datalist>
            <Button type="submit" size="lg" className="h-10">
              <CornerDownLeft />
              Probar
            </Button>
          </div>
          <p id="lenguaje-ayuda" className="text-xs text-muted-foreground">
            {error ? (
              <span className="text-destructive">{error}</span>
            ) : (
              `Intento ${game.guesses.length + 1} de ${game.attempts} · Paradigmas en parte = comparten alguno · Año en parte = a 5 años o menos`
            )}
          </p>
        </form>
      )}

      <ResultPanel
        status={game.status}
        answer={answer.name}
        why={puzzle.why}
        share={share}
        stats={game.stats}
        attempts={game.attempts}
        isPractice={game.isPractice}
        onPractice={startPractice}
        onBack={game.backToDaily}
      />
    </div>
  );
}
