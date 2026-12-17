"use client";

import { CornerDownLeft } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  BLANK,
  COMPLETE_PUZZLES,
  type CompletePuzzle,
  OUTPUT_PUZZLES,
} from "@/data/puzzles";
import { charLength, scoreChars } from "@/lib/game/engine";
import { modeInfo } from "@/lib/game/modes";
import { charRows, shareText } from "@/lib/game/share";
import { useGame } from "@/lib/game/use-game";
import { CodeFrame, CodeLine, TileLegend, TileRow } from "./board";
import { GameHeader, GameSkeleton, ResultPanel } from "./game-shell";

/** «Completa el script» y «¿Qué imprime?»: adivinar un texto carácter a carácter. */
export function CharGame({ variant }: { variant: "completa" | "salida" }) {
  const mode = modeInfo(variant);
  const bank: readonly CompletePuzzle[] =
    variant === "completa" ? COMPLETE_PUZZLES : OUTPUT_PUZZLES;
  const game = useGame({
    mode: variant,
    bank,
    attempts: mode.attempts,
    isWin: (guess, p) => guess === p.answer,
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
  const length = charLength(puzzle.answer);
  const finished = game.status !== "playing";
  const rows = game.guesses.map((g) => scoreChars(g, puzzle.answer));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (charLength(draft) !== length) {
      setError(`Debe tener exactamente ${length} caracteres.`);
      return;
    }
    if (game.guesses.includes(draft)) {
      setError("Ya probaste eso.");
      return;
    }
    setError(null);
    game.submit(draft);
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
          rows: charRows(rows),
          url:
            typeof location === "undefined"
              ? ""
              : `${location.origin}/${variant}`,
        });

  const empty = Math.max(
    0,
    game.attempts - game.guesses.length - (finished ? 0 : 1),
  );

  return (
    <div className="space-y-6">
      {header}

      <CodeFrame label={puzzle.label}>
        {puzzle.code.split("\n").map((line, i) => (
          <CodeLine key={`${puzzle.id}-${i}`} n={i + 1}>
            {variant === "completa" && line.includes(BLANK) ? (
              <>
                {line.split(BLANK)[0]}
                <mark className="rounded bg-highlight-soft px-0.5 text-highlight-foreground">
                  {finished ? puzzle.answer : "_".repeat(length)}
                </mark>
                {line.split(BLANK)[1]}
              </>
            ) : (
              line
            )}
          </CodeLine>
        ))}
      </CodeFrame>

      <div className="space-y-1.5">
        {game.guesses.map((g, i) => (
          <TileRow key={`${i}-${g}`} length={length} text={g} marks={rows[i]} />
        ))}
        {!finished && <TileRow length={length} text={draft} />}
        {Array.from({ length: empty }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: filas vacías de relleno
          <TileRow key={`vacia-${i}`} length={length} />
        ))}
      </div>

      {!finished && (
        <form onSubmit={onSubmit} className="space-y-2">
          <label htmlFor="intento" className="text-sm font-medium">
            {variant === "completa" ? "¿Qué va en el hueco?" : "¿Qué imprime?"}
          </label>
          <div className="flex gap-2">
            <input
              id="intento"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setError(null);
              }}
              maxLength={length}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={error ? true : undefined}
              aria-describedby="intento-ayuda"
              className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-card px-3 font-mono text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
            />
            <Button type="submit" size="lg" className="h-10">
              <CornerDownLeft />
              Probar
            </Button>
          </div>
          <p id="intento-ayuda" className="text-xs text-muted-foreground">
            {error ? (
              <span className="text-destructive">{error}</span>
            ) : (
              `${charLength(draft)}/${length} caracteres · intento ${game.guesses.length + 1} de ${game.attempts}`
            )}
          </p>
          <TileLegend />
        </form>
      )}

      <ResultPanel
        status={game.status}
        answer={puzzle.answer}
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
