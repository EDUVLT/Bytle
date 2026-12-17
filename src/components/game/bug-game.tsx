"use client";

import { Bug, Flame, Snowflake, Thermometer } from "lucide-react";
import { BUG_PUZZLES } from "@/data/puzzles";
import { type Warmth, warmth } from "@/lib/game/engine";
import { modeInfo } from "@/lib/game/modes";
import { shareText, warmthRow } from "@/lib/game/share";
import { useGame } from "@/lib/game/use-game";
import { cn } from "@/lib/utils";
import { CodeFrame, CodeLine } from "./board";
import { GameHeader, GameSkeleton, ResultPanel } from "./game-shell";

const WARMTH: Record<
  Exclude<Warmth, "exact">,
  { text: string; Icon: typeof Flame; className: string }
> = {
  hot: {
    text: "Muy cerca",
    Icon: Flame,
    className: "bg-highlight text-on-highlight",
  },
  warm: {
    text: "Tibio",
    Icon: Thermometer,
    className: "bg-highlight-soft text-highlight-foreground",
  },
  cold: {
    text: "Lejos",
    Icon: Snowflake,
    className: "bg-muted text-muted-foreground",
  },
};

export function BugGame() {
  const mode = modeInfo("bug");
  const game = useGame({
    mode: "bug",
    bank: BUG_PUZZLES,
    attempts: mode.attempts,
    isWin: (guess, p) => Number(guess) === p.bugLine,
  });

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
  const finished = game.status !== "playing";
  const picks = new Map(
    game.guesses.map((g) => [Number(g), warmth(Number(g), puzzle.bugLine)]),
  );

  const share =
    game.day === null
      ? null
      : shareText({
          day: game.day,
          title: mode.title,
          won: game.status === "won",
          used: game.guesses.length,
          attempts: game.attempts,
          rows: warmthRow([...picks.values()]),
          url: typeof location === "undefined" ? "" : `${location.origin}/bug`,
        });

  return (
    <div className="space-y-6">
      {header}

      <CodeFrame
        label={puzzle.label}
        aside={
          !finished && (
            <span>
              {game.attempts - game.guesses.length} intento
              {game.attempts - game.guesses.length === 1 ? "" : "s"}
            </span>
          )
        }
      >
        {puzzle.code.split("\n").map((line, i) => {
          const n = i + 1;
          const pick = picks.get(n);
          const isBug = finished && n === puzzle.bugLine;
          const hint = pick && pick !== "exact" ? WARMTH[pick] : null;
          const canPick = !finished && !pick && line.trim() !== "";
          return (
            <CodeLine
              key={`${puzzle.id}-${n}`}
              n={n}
              className={cn(
                isBug && "bg-destructive/10",
                pick === "exact" && "bg-success/15",
              )}
            >
              {canPick ? (
                <button
                  type="button"
                  onClick={() => game.submit(String(n))}
                  aria-label={`Línea ${n}: ${line.trim()}`}
                  className="tap -mx-1 w-[calc(100%+0.5rem)] rounded px-1 text-left hover:bg-highlight-soft focus-visible:bg-highlight-soft focus-visible:outline-none"
                >
                  {line}
                </button>
              ) : (
                // La pista va antes del código: en móvil, al final quedaría fuera de la vista.
                <span className="inline-flex items-center gap-2">
                  {hint && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded px-1.5 font-sans text-xs",
                        hint.className,
                      )}
                    >
                      <hint.Icon aria-hidden="true" className="size-3" />
                      {hint.text}
                    </span>
                  )}
                  {isBug && (
                    <span className="inline-flex items-center gap-1 rounded bg-destructive/15 px-1.5 font-sans text-xs text-destructive">
                      <Bug aria-hidden="true" className="size-3" />
                      Aquí
                    </span>
                  )}
                  <span
                    className={cn(
                      pick &&
                        pick !== "exact" &&
                        "line-through decoration-muted-foreground/60",
                    )}
                  >
                    {line}
                  </span>
                </span>
              )}
            </CodeLine>
          );
        })}
      </CodeFrame>

      {!finished && (
        <p className="text-xs text-muted-foreground">
          Muy cerca = a una línea · Tibio = a dos o tres · Lejos = a más de tres
        </p>
      )}

      <ResultPanel
        status={game.status}
        answer={`línea ${puzzle.bugLine}`}
        why={`${puzzle.why} Corrección: \`${puzzle.fix}\``}
        share={share}
        stats={game.stats}
        attempts={game.attempts}
        isPractice={game.isPractice}
        onPractice={game.startPractice}
        onBack={game.backToDaily}
      />
    </div>
  );
}
