# Bytle

Un reto de código al día. Bytle es un juego de adivinanzas de programación, en español, con
cuatro modos diarios. Cada reto termina con una explicación: no se trata solo de acertar, sino
de entender por qué.

Juega en **https://bytle.vercel.app**. Un proyecto de **EDUVLT**, como [MallaHub](https://github.com/eduvlt/MallaHub).

Cada subida a `main` se despliega sola en Vercel.

## Modos

| Modo | Ruta | Intentos | Pista |
|---|---|---|---|
| Adivina el lenguaje | `/lenguaje` | 6 | Empiezas con 2 líneas y cada fallo revela una más. Cada intento compara paradigmas, tipado, ejecución, memoria, sintaxis y año. |
| Completa el script | `/completa` | 6 | Falta un token. Cada carácter se marca: en su lugar, en otra posición o no está. |
| ¿Qué imprime? | `/salida` | 6 | Escribes la salida exacta; mismas pistas por carácter. |
| Encuentra el bug | `/bug` | 3 | Tocas la línea del error; si fallas, te dice si estás muy cerca, tibio o lejos. |

- Todos ven el mismo reto por modo cada día. El día cambia a medianoche de Lima; el reto #1 fue el 17/12/2026.
- El banco se recorre sin repetir: cada vuelta usa otra permutación, fija para todos (`pickDaily`).
- «Practicar con otro» abre retos al azar que no cuentan para la racha.
- Al terminar se puede copiar el resultado (cuadros de colores, sin revelar la respuesta).

## Privacidad

No hay cuentas ni servidor. La partida del día y las estadísticas viven solo en el
`localStorage` del navegador (`bytle:partida:<modo>`, `bytle:stats:<modo>`).

## Stack

El mismo que el frontend de MallaHub: Next.js 16 (App Router, Cache Components, React
Compiler), React 19, Tailwind CSS 4, componentes de Base UI con el estilo de shadcn, íconos de
Lucide, Biome y pnpm. Las pruebas de la lógica usan Vitest. Todas las páginas son estáticas.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm test       # lógica del juego y validación del banco de retos
pnpm lint       # Biome
pnpm typecheck
pnpm build
```

## Estructura

```
src/
  app/                 portada y una página por modo
  components/game/     tablero, casillas, panel de resultado y un componente por modo
  data/languages.ts    lenguajes y sus atributos (para «Adivina el lenguaje»)
  data/puzzles.ts      banco de retos de los cuatro modos
  lib/game/engine.ts   lógica pura: día del reto, selección diaria, pistas
  lib/game/storage.ts  progreso y estadísticas en localStorage
  lib/game/use-game.ts estado de una partida (diaria o de práctica)
```

## Añadir retos

Agrega un objeto al final de la lista que corresponda en `src/data/puzzles.ts`, con un `id`
nuevo y una explicación (`why`). En «Completa el script», el hueco se marca con `<?>` y debe
aparecer una sola vez. Antes de subirlo:

1. Ejecuta el código y confirma la respuesta (sobre todo en «¿Qué imprime?»).
2. Corre `pnpm test`: valida ids únicos, un solo hueco, respuestas en una línea y que la línea del bug exista.

## Hoja de ruta

- **Más banco:** hoy hay 14 + 16 + 14 + 9 retos; con uno por día, el de bugs se repite en 9 días. Meta: 60 por modo.
- **Dificultad por día de la semana** (lunes fácil, viernes difícil) y etiqueta de tema por reto.
- **Modos nuevos:** «Adivina el comando» (Git, Bash, Docker), «¿Qué complejidad tiene?» (Big-O), «Regex».
- **Retos por curso:** enlazar retos con cursos de MallaHub (por ejemplo, ADA o BD I) para repasar.
- **Cuentas opcionales:** sincronizar la racha con la cuenta de MallaHub, solo con consentimiento, igual que el planificador.

## Licencia

AGPL-3.0-or-later. Ver [LICENSE](LICENSE).
