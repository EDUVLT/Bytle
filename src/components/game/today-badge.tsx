"use client";

import { Check, Circle, X } from "lucide-react";
import { useSyncExternalStore } from "react";
import { dayNumber } from "@/lib/game/engine";
import { type ModeSlug, todayStatus } from "@/lib/game/storage";

const noopSubscribe = () => () => {};

/** Estado de hoy en la tarjeta de la portada: sin jugar, ganado en N o perdido. */
export function TodayBadge({
  mode,
  attempts,
}: {
  mode: ModeSlug;
  attempts: number;
}) {
  // Se devuelve un texto (no un objeto) para que la instantánea sea estable entre lecturas.
  const snapshot = useSyncExternalStore(
    noopSubscribe,
    () => {
      const today = todayStatus(mode, dayNumber(Date.now()));
      return today ? `${today.status}:${today.attempts}` : "nuevo";
    },
    () => null,
  );
  if (snapshot === null) return null;

  const [status, used] = snapshot.split(":");
  const base =
    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium";
  if (status === "won")
    return (
      <span className={`${base} bg-success/15 text-success`}>
        <Check aria-hidden="true" className="size-3" />
        Resuelto en {used}/{attempts}
      </span>
    );
  if (status === "lost")
    return (
      <span className={`${base} bg-destructive/10 text-destructive`}>
        <X aria-hidden="true" className="size-3" />
        No salió hoy
      </span>
    );
  if (status === "playing")
    return (
      <span className={`${base} bg-highlight-soft text-highlight-foreground`}>
        <Circle aria-hidden="true" className="size-3" />
        En juego · {used}/{attempts}
      </span>
    );
  return (
    <span className={`${base} bg-muted text-muted-foreground`}>Nuevo hoy</span>
  );
}
