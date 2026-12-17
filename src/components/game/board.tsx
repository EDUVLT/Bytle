import type { CSSProperties, ReactNode } from "react";
import type { Mark } from "@/lib/game/engine";
import { cn } from "@/lib/utils";

/** Marco de código con número de línea. Cada hijo es una `CodeLine`. */
export function CodeFrame({
  label,
  aside,
  children,
}: {
  label: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border bg-card">
      <figcaption className="flex items-center justify-between gap-2 border-b bg-muted px-3 py-1.5 font-mono text-xs text-muted-foreground">
        <span>{label}</span>
        {aside}
      </figcaption>
      <ol className="overflow-x-auto py-2 font-mono text-[13px] leading-6">
        {children}
      </ol>
    </figure>
  );
}

export function CodeLine({
  n,
  children,
  className,
}: {
  n: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <li className={cn("flex min-w-max", className)}>
      <span
        aria-hidden="true"
        className="w-10 shrink-0 pr-3 text-right text-muted-foreground/60 select-none"
      >
        {n}
      </span>
      <span className="pr-4 whitespace-pre">{children}</span>
    </li>
  );
}

const MARK_LABEL: Record<Mark, string> = {
  correct: "en su lugar",
  present: "está, en otra posición",
  absent: "no está",
};

/**
 * Una fila de casillas. Sin `marks`, es la fila que se está escribiendo (o una vacía).
 * Además del color, «presente» lleva un punto y «en su lugar» un subrayado: nunca solo color.
 */
export function TileRow({
  length,
  text = "",
  marks,
}: {
  length: number;
  text?: string;
  marks?: Mark[];
}) {
  const chars = [...text];
  const label = marks
    ? chars
        .map((c, i) => `${c === " " ? "espacio" : c}: ${MARK_LABEL[marks[i]]}`)
        .join("; ")
    : undefined;
  return (
    <div
      className="grid gap-1"
      style={{ gridTemplateColumns: `repeat(${length}, minmax(0, 2.5rem))` }}
    >
      {label && <span className="sr-only">{label}</span>}
      {Array.from({ length }, (_, i) => {
        const ch = chars[i] ?? "";
        const mark = marks?.[i];
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: casillas de posición fija
            key={i}
            aria-hidden={marks ? "true" : undefined}
            style={{ "--i": i } as CSSProperties}
            className={cn(
              "relative flex aspect-[4/5] items-center justify-center rounded-md border font-mono text-[clamp(0.7rem,3.5vw,1.1rem)] font-semibold",
              !mark && (ch ? "border-foreground/40 bg-card" : "bg-card"),
              mark && "tile-reveal",
              mark === "correct" &&
                "border-success bg-success text-white underline decoration-2 underline-offset-4",
              mark === "present" &&
                "border-highlight bg-highlight text-on-highlight",
              mark === "absent" &&
                "border-transparent bg-muted text-muted-foreground",
            )}
          >
            {ch === " " ? <span className="opacity-50">·</span> : ch}
            {mark === "present" && (
              <span className="absolute top-1 right-1 size-1.5 rounded-full bg-on-highlight" />
            )}
          </span>
        );
      })}
    </div>
  );
}

/** Leyenda de las casillas, para quien juega por primera vez. */
export function TileLegend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      <li className="inline-flex items-center gap-1.5">
        <span className="size-3 rounded-sm bg-success" /> En su lugar
      </li>
      <li className="inline-flex items-center gap-1.5">
        <span className="relative size-3 rounded-sm bg-highlight">
          <span className="absolute top-0.5 right-0.5 size-1 rounded-full bg-on-highlight" />
        </span>{" "}
        En otra posición
      </li>
      <li className="inline-flex items-center gap-1.5">
        <span className="size-3 rounded-sm bg-muted ring-1 ring-border" /> No
        está
      </li>
    </ul>
  );
}
