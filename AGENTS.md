<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Bytle

- Diseño: mismos tokens que MallaHub (`src/app/globals.css`, ver `MallaHub/DESIGN.md`). Nunca emojis en la interfaz; los cuadros de color solo van en el texto para compartir (`src/lib/game/share.ts`).
- Toda decisión de juego (día, selección diaria, pistas) es pura y vive en `src/lib/game/engine.ts`, con pruebas en `engine.test.ts`.
- El día depende del reloj del jugador: se lee en el cliente (`useToday`), nunca al prerenderizar.
- Retos nuevos en `src/data/puzzles.ts`. Ejecuta el código antes de fijar una respuesta de «¿Qué imprime?».
- Sin cuentas ni servidor: el progreso solo vive en `localStorage`. Si eso cambia, hace falta una página de privacidad.
