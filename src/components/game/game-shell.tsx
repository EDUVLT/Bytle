"use client";

import { Check, Copy, Dices, RotateCcw } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import type { ModeInfo } from "@/lib/game/modes";
import type { Stats, Status } from "@/lib/game/storage";
import { useCountdown } from "@/lib/game/use-game";

/** Texto de los retos: `código` y *énfasis*, sin depender de una librería de Markdown. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    const key = `${i}-${part}`;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 1)
      return (
        <code
          key={key}
          className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    if (part.startsWith("*") && part.endsWith("*") && part.length > 1)
      return <em key={key}>{part.slice(1, -1)}</em>;
    return part;
  });
}

export function GameHeader({
  mode,
  day,
  isPractice,
}: {
  mode: ModeInfo;
  day: number | null;
  isPractice: boolean;
}) {
  return (
    <header className="space-y-2">
      <p className="eyebrow">
        {isPractice
          ? "Práctica"
          : day === null
            ? "Reto del día"
            : `Reto #${day}`}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight">{mode.title}</h1>
      <p className="max-w-prose text-sm text-muted-foreground">{mode.rules}</p>
    </header>
  );
}

export function GameSkeleton() {
  return (
    <div className="skeleton-region space-y-3" aria-busy="true">
      <div className="h-40 rounded-xl bg-muted" />
      <div className="h-10 w-2/3 rounded-lg bg-muted" />
    </div>
  );
}

function StatsView({ stats, attempts }: { stats: Stats; attempts: number }) {
  const winRate = stats.played
    ? Math.round((stats.won / stats.played) * 100)
    : 0;
  const top = Math.max(1, ...stats.dist);
  return (
    <div className="space-y-3">
      <dl className="grid grid-cols-4 gap-2 text-center">
        {[
          ["Jugados", stats.played],
          ["% ganados", winRate],
          ["Racha", stats.streak],
          ["Mejor racha", stats.maxStreak],
        ].map(([label, value]) => (
          <div key={label}>
            <dd className="font-mono text-2xl font-semibold">{value}</dd>
            <dt className="text-xs text-muted-foreground">{label}</dt>
          </div>
        ))}
      </dl>
      <div>
        <p className="mb-1 text-xs text-muted-foreground">Intentos al ganar</p>
        <ol className="space-y-1">
          {stats.dist.slice(0, attempts).map((count, i) => (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: un renglón por número de intento
              key={i}
              className="flex items-center gap-2 font-mono text-xs"
            >
              <span className="w-3 text-right">{i + 1}</span>
              <span
                className="rounded-sm bg-foreground/80 px-1.5 text-right text-background"
                style={{ width: `${Math.max(8, (count / top) * 100)}%` }}
              >
                {count}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Panel al terminar: la respuesta, por qué, compartir, estadísticas y práctica. */
export function ResultPanel({
  status,
  answer,
  why,
  share,
  stats,
  attempts,
  isPractice,
  onPractice,
  onBack,
}: {
  status: Status;
  answer: ReactNode;
  why: string;
  share: string | null;
  stats: Stats | null;
  attempts: number;
  isPractice: boolean;
  onPractice: () => void;
  onBack: () => void;
}) {
  const countdown = useCountdown();
  const [copied, setCopied] = useState(false);
  if (status === "playing") return null;

  async function copy() {
    if (!share) return;
    try {
      await navigator.clipboard.writeText(share);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-live="polite"
      className="space-y-5 rounded-xl border bg-card p-4 sm:p-5"
    >
      <div className="space-y-1">
        <p className="eyebrow">
          {status === "won" ? "¡Lo lograste!" : "Esta vez no"}
        </p>
        <p className="text-lg font-semibold">
          Respuesta: <span className="highlight font-mono">{answer}</span>
        </p>
        <p className="text-sm leading-relaxed">
          <RichText text={why} />
        </p>
      </div>

      {!isPractice && stats && <StatsView stats={stats} attempts={attempts} />}

      <div className="flex flex-wrap items-center gap-2">
        {share && !isPractice && (
          <Button onClick={copy}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copiado" : "Copiar resultado"}
          </Button>
        )}
        <Button variant="outline" onClick={onPractice}>
          <Dices />
          {isPractice ? "Otro de práctica" : "Practicar con otro"}
        </Button>
        {isPractice && (
          <Button variant="ghost" onClick={onBack}>
            <RotateCcw />
            Volver al reto del día
          </Button>
        )}
      </div>

      {!isPractice && countdown && (
        <p className="text-sm text-muted-foreground">
          Siguiente reto en{" "}
          <span className="font-mono text-foreground">{countdown}</span>
        </p>
      )}
    </section>
  );
}
