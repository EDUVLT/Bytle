import type { AttrMark, LanguageFeedback, Mark, Warmth } from "./engine";

// Los cuadros de color solo van en el texto para compartir (redes, chats), nunca en la interfaz.
const CHAR: Record<Mark, string> = {
  correct: "🟩",
  present: "🟨",
  absent: "⬛",
};
const ATTR: Record<AttrMark, string> = {
  correct: "🟩",
  partial: "🟨",
  absent: "⬛",
};
const WARMTH: Record<Warmth, string> = {
  exact: "🟩",
  hot: "🟧",
  warm: "🟨",
  cold: "⬛",
};

export function charRows(rows: Mark[][]): string[] {
  return rows.map((r) => r.map((m) => CHAR[m]).join(""));
}

export function languageRows(rows: LanguageFeedback[]): string[] {
  return rows.map((f) =>
    [f.paradigms, f.typing, f.execution, f.memory, f.syntax, f.year.mark]
      .map((m) => ATTR[m])
      .join(""),
  );
}

export function warmthRow(rows: Warmth[]): string[] {
  return [rows.map((w) => WARMTH[w]).join("")];
}

export function shareText({
  day,
  title,
  won,
  used,
  attempts,
  rows,
  url,
}: {
  day: number;
  title: string;
  won: boolean;
  used: number;
  attempts: number;
  rows: string[];
  url: string;
}) {
  const score = won ? `${used}/${attempts}` : `X/${attempts}`;
  return [`Bytle #${day} · ${title} ${score}`, "", ...rows, "", url].join("\n");
}
