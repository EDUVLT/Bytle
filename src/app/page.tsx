import { ArrowRight, Bug, Code, Terminal, TextCursorInput } from "lucide-react";
import Link from "next/link";
import { TodayBadge } from "@/components/game/today-badge";
import { MODES } from "@/lib/game/modes";
import type { ModeSlug } from "@/lib/game/storage";

const ICONS: Record<ModeSlug, typeof Code> = {
  lenguaje: Code,
  completa: TextCursorInput,
  salida: Terminal,
  bug: Bug,
};

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <p className="eyebrow">Un reto de código al día</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Lee código como quien lee un <span className="highlight">libro</span>.
        </h1>
        <p className="max-w-prose text-muted-foreground">
          Cuatro retos nuevos cada día a medianoche (hora de Lima). Cada uno
          termina con una explicación: no se trata solo de acertar, sino de
          entender por qué.
        </p>
      </section>

      <ul className="grid gap-3 sm:grid-cols-2">
        {MODES.map((m) => {
          const Icon = ICONS[m.slug];
          return (
            <li key={m.slug}>
              <Link
                href={`/${m.slug}`}
                className="group flex h-full flex-col gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-foreground/30 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-muted">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <TodayBadge mode={m.slug} attempts={m.attempts} />
                </span>
                <span className="space-y-1">
                  <span className="block font-heading text-lg font-semibold">
                    {m.title}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {m.pitch}
                  </span>
                </span>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium">
                  Jugar
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="space-y-2 text-sm text-muted-foreground">
        <h2 className="text-base font-semibold text-foreground">
          Cómo funciona
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Todos ven el mismo reto del día en cada modo.</li>
          <li>
            Tienes 6 intentos (3 en «Encuentra el bug»). Al terminar puedes
            copiar tu resultado sin revelar la respuesta.
          </li>
          <li>
            «Practicar con otro» abre retos al azar que no cuentan para tu
            racha.
          </li>
          <li>
            No hay cuentas: tu racha y estadísticas viven en este navegador.
          </li>
        </ul>
      </section>
    </div>
  );
}
