/**
 * Banco de retos de Bytle. Cada reto trae una explicación: el objetivo no es solo acertar,
 * sino entender por qué. Para añadir uno, agrégalo al final de su lista con un `id` nuevo;
 * `pnpm test` valida el formato.
 */

/** Marca del hueco en «Completa el script». Debe aparecer una sola vez en el código. */
export const BLANK = "<?>";

export interface LanguagePuzzle {
  id: string;
  languageId: string;
  code: string;
  why: string;
}

export interface CompletePuzzle {
  id: string;
  label: string;
  code: string;
  answer: string;
  why: string;
}

export interface OutputPuzzle {
  id: string;
  label: string;
  code: string;
  answer: string;
  why: string;
}

export interface BugPuzzle {
  id: string;
  label: string;
  code: string;
  /** Línea con el error, contando desde 1. */
  bugLine: number;
  fix: string;
  why: string;
}

const code = (text: string) => text.replace(/^\n/, "").trimEnd();

// ── Adivina el lenguaje ───────────────────────────────────────────────────────────────

export const LANGUAGE_PUZZLES: LanguagePuzzle[] = [
  {
    id: "lang-python-promedio",
    languageId: "python",
    code: code(`
def promedio(notas):
    if not notas:
        return 0
    total = sum(notas)
    return total / len(notas)

print(f"{promedio([14, 16, 18]):.1f}")`),
    why: '`def` con dos puntos, bloques por indentación y f-strings (`f"..."`) son marcas de Python.',
  },
  {
    id: "lang-rust-struct",
    languageId: "rust",
    code: code(`
struct Curso {
    nombre: String,
    creditos: u8,
}

impl Curso {
    fn es_pesado(&self) -> bool {
        self.creditos >= 4
    }
}`),
    why: "`impl` separa los datos de los métodos, `&self` presta el valor y `u8` es un entero sin signo de 8 bits: todo eso es Rust.",
  },
  {
    id: "lang-go-struct",
    languageId: "go",
    code: code(`
type Curso struct {
    Nombre   string
    Creditos int
}

func (c Curso) EsPesado() bool {
    return c.Creditos >= 4
}`),
    why: "`type X struct`, el tipo después del nombre y el receptor `(c Curso)` antes del método son propios de Go. La mayúscula inicial hace público el campo.",
  },
  {
    id: "lang-haskell-promedio",
    languageId: "haskell",
    code: code(`
promedio :: [Double] -> Double
promedio [] = 0
promedio xs = sum xs / fromIntegral (length xs)

main :: IO ()
main = print (promedio [14, 16, 18])`),
    why: "La firma con `::` y `->`, la definición por casos (*pattern matching*) y `IO ()` son de Haskell.",
  },
  {
    id: "lang-ruby-clase",
    languageId: "ruby",
    code: code(`
class Curso
  attr_reader :nombre, :creditos

  def initialize(nombre, creditos)
    @nombre = nombre
    @creditos = creditos
  end
end`),
    why: "`attr_reader`, los símbolos (`:nombre`), las variables de instancia con `@` y los bloques que cierran con `end` delatan a Ruby.",
  },
  {
    id: "lang-js-reduce",
    languageId: "javascript",
    code: code(`
const cursos = [
  { nombre: "ADA", creditos: 4 },
  { nombre: "BD I", creditos: 3 },
];

const total = cursos.reduce((suma, c) => suma + c.creditos, 0);
document.querySelector("#total").textContent = total;`),
    why: "Funciones flecha, objetos literales y `document.querySelector` (el DOM del navegador) sin anotaciones de tipo: JavaScript.",
  },
  {
    id: "lang-c-suma",
    languageId: "c",
    code: code(`
#include <stdio.h>

int main(void) {
    int notas[] = {14, 16, 18};
    int total = 0;
    for (int i = 0; i < 3; i++) total += notas[i];
    printf("%d\\n", total);
    return 0;
}`),
    why: "`#include <stdio.h>`, `int main(void)` y `printf` con formato `%d` son C clásico. En C++ se usaría `<iostream>`.",
  },
  {
    id: "lang-elixir-modulo",
    languageId: "elixir",
    code: code(`
defmodule Notas do
  def promedio([]), do: 0

  def promedio(notas) do
    Enum.sum(notas) / length(notas)
  end
end`),
    why: "`defmodule`, varias cláusulas de la misma función y la forma corta `, do:` son de Elixir.",
  },
  {
    id: "lang-kotlin-data",
    languageId: "kotlin",
    code: code(`
fun main() {
    val cursos = listOf(Curso("ADA", 4), Curso("IHC", 3))
    val total = cursos.sumOf { it.creditos }
    println("Créditos: $total")
}

data class Curso(val nombre: String, val creditos: Int)`),
    why: "`fun`, `val`, el `it` implícito en las lambdas, la interpolación `$total` y `data class` son Kotlin.",
  },
  {
    id: "lang-lua-tabla",
    languageId: "lua",
    code: code(`
local notas = {14, 16, 18}
local total = 0

for _, n in ipairs(notas) do
  total = total + n
end

print("Promedio: " .. total / #notas)`),
    why: "`local`, las tablas con llaves, `ipairs`, el operador `..` para concatenar y `#` para la longitud son de Lua.",
  },
  {
    id: "lang-swift-struct",
    languageId: "swift",
    code: code(`
struct Curso {
    let nombre: String
    let creditos: Int
}

let cursos = [Curso(nombre: "ADA", creditos: 4)]
let total = cursos.map { $0.creditos }.reduce(0, +)
print("Créditos: \\(total)")`),
    why: "Argumentos con etiqueta (`nombre:`), `$0` en los cierres y la interpolación `\\(total)` son de Swift.",
  },
  {
    id: "lang-java-main",
    languageId: "java",
    code: code(`
public class Main {
    public static void main(String[] args) {
        int[] notas = {14, 16, 18};
        int total = 0;
        for (int n : notas) total += n;
        System.out.println("Total: " + total);
    }
}`),
    why: "`public static void main(String[] args)` y `System.out.println` son el saludo inicial de Java.",
  },
  {
    id: "lang-cpp-vector",
    languageId: "cpp",
    code: code(`
#include <iostream>
#include <vector>

int main() {
    std::vector<int> notas{14, 16, 18};
    int total = 0;
    for (int n : notas) total += n;
    std::cout << total << '\\n';
}`),
    why: "`std::vector`, `std::cout <<` y la inicialización con llaves son C++.",
  },
  {
    id: "lang-julia-funcion",
    languageId: "julia",
    code: code(`
function promedio(notas::Vector{Float64})
    isempty(notas) && return 0.0
    return sum(notas) / length(notas)
end

println(promedio([14.0, 16.0, 18.0]))`),
    why: "`function ... end`, las anotaciones `::Vector{Float64}` y `println` son de Julia.",
  },
];

// ── Completa el script ────────────────────────────────────────────────────────────────

export const COMPLETE_PUZZLES: CompletePuzzle[] = [
  {
    id: "complete-python-readlines",
    label: "Python",
    code: code(`
with open("notas.txt") as f:
    lineas = f.<?>()

print(len(lineas), "líneas")`),
    answer: "readlines",
    why: "`readlines()` devuelve una lista con cada línea del archivo; `read()` devolvería un solo texto.",
  },
  {
    id: "complete-js-fetch",
    label: "JavaScript",
    code: code(`
const res = await <?>("/api/cursos");
const cursos = await res.json();`),
    answer: "fetch",
    why: "`fetch` hace la petición HTTP y devuelve una promesa con la respuesta; `res.json()` lee el cuerpo como JSON.",
  },
  {
    id: "complete-python-comprension",
    label: "Python",
    code: code(`
cuadrados = [n ** 2 <?> n in range(5)]
print(cuadrados)  # [0, 1, 4, 9, 16]`),
    answer: "for",
    why: "Una lista por comprensión se escribe `[expresión for variable in iterable]`.",
  },
  {
    id: "complete-react-usestate",
    label: "React",
    code: code(`
function Menu() {
  const [abierto, setAbierto] = <?>(false);
  return <button onClick={() => setAbierto(!abierto)}>Menú</button>;
}`),
    answer: "useState",
    why: "`useState` guarda un valor entre renders y devuelve el valor y la función que lo cambia.",
  },
  {
    id: "complete-sql-groupby",
    label: "SQL",
    code: code(`
SELECT carrera, COUNT(*)
FROM alumnos
<?> carrera;`),
    answer: "GROUP BY",
    why: "`GROUP BY` junta las filas por carrera para que `COUNT(*)` cuente cuántos alumnos hay en cada una.",
  },
  {
    id: "complete-bash-grep",
    label: "Bash",
    code: code(`
for f in *.log; do
  <?> -n "ERROR" "$f"
done`),
    answer: "grep",
    why: "`grep` busca un patrón en un archivo; `-n` muestra el número de línea de cada coincidencia.",
  },
  {
    id: "complete-c-malloc",
    label: "C",
    code: code(`
int *notas = <?>(n * sizeof(int));
if (notas == NULL) return 1;`),
    answer: "malloc",
    why: "`malloc` reserva memoria en el heap y devuelve `NULL` si no puede; luego hay que liberarla con `free`.",
  },
  {
    id: "complete-git-checkout",
    label: "Git",
    code: code(`
git <?> -b feature/login
git add .
git commit -m "feat: inicio de sesión"`),
    answer: "checkout",
    why: "`git checkout -b` crea una rama y se cambia a ella. La forma nueva es `git switch -c`.",
  },
  {
    id: "complete-java-main",
    label: "Java",
    code: code(`
public class Hola {
    public static void <?>(String[] args) {
        System.out.println("Hola, EDUVLT");
    }
}`),
    answer: "main",
    why: "La JVM empieza a ejecutar por `public static void main(String[] args)`.",
  },
  {
    id: "complete-go-nil",
    label: "Go",
    code: code(`
datos, err := os.ReadFile("malla.json")
if err != <?> {
    return err
}`),
    answer: "nil",
    why: "En Go los errores se devuelven como valor; `nil` significa que no hubo error.",
  },
  {
    id: "complete-rust-vec",
    label: "Rust",
    code: code(`
let mut notas = Vec::<?>();
notas.push(14);
notas.push(16);`),
    answer: "new",
    why: "`Vec::new()` crea un vector vacío; `mut` permite modificarlo con `push`.",
  },
  {
    id: "complete-python-main",
    label: "Python",
    code: code(`
def main():
    print("Hola")

if __name__ == "<?>":
    main()`),
    answer: "__main__",
    why: '`__name__` vale `"__main__"` solo cuando el archivo se ejecuta directamente, no cuando se importa.',
  },
  {
    id: "complete-css-grid",
    label: "CSS",
    code: code(`
.malla {
  display: <?>;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}`),
    answer: "grid",
    why: "`grid-template-columns` solo funciona si el contenedor tiene `display: grid`.",
  },
  {
    id: "complete-docker-from",
    label: "Dockerfile",
    code: code(`
<?> node:24-alpine
WORKDIR /app
COPY . .
RUN npm ci`),
    answer: "FROM",
    why: "Todo Dockerfile empieza con `FROM`, que elige la imagen base.",
  },
  {
    id: "complete-js-reduce",
    label: "JavaScript",
    code: code(`
const notas = [14, 16, 18];
const total = notas.<?>((suma, n) => suma + n, 0);`),
    answer: "reduce",
    why: "`reduce` recorre el arreglo acumulando un valor; el `0` es el valor inicial de `suma`.",
  },
  {
    id: "complete-cpp-cout",
    label: "C++",
    code: code(`
#include <iostream>

int main() {
    std::<?> << "Hola, EDUVLT" << std::endl;
}`),
    answer: "cout",
    why: "`std::cout` es la salida estándar y `<<` le envía datos.",
  },
];

// ── ¿Qué imprime? ─────────────────────────────────────────────────────────────────────

export const OUTPUT_PUZZLES: OutputPuzzle[] = [
  {
    id: "output-python-lista-por-dos",
    label: "Python",
    code: code(`
print([1, 2, 3] * 2)`),
    answer: "[1, 2, 3, 1, 2, 3]",
    why: "Multiplicar una lista por un entero la repite; no multiplica cada elemento.",
  },
  {
    id: "output-js-flotantes",
    label: "JavaScript",
    code: code(`
console.log(0.1 + 0.2 === 0.3);`),
    answer: "false",
    why: "0.1 y 0.2 no tienen representación exacta en binario: la suma da 0.30000000000000004.",
  },
  {
    id: "output-js-sort",
    label: "JavaScript",
    code: code(`
console.log([10, 1, 3].sort().join(","));`),
    answer: "1,10,3",
    why: 'Sin función de comparación, `sort` ordena como texto: "10" va antes que "3". Usa `sort((a, b) => a - b)`.',
  },
  {
    id: "output-python-reversa",
    label: "Python",
    code: code(`
print("eduvlt"[::-1])`),
    answer: "tlvude",
    why: "El slice `[::-1]` recorre el texto con paso -1, es decir, al revés.",
  },
  {
    id: "output-js-typeof-null",
    label: "JavaScript",
    code: code(`
console.log(typeof null);`),
    answer: "object",
    why: 'Es un error histórico de JavaScript que se mantiene por compatibilidad: `typeof null` es "object".',
  },
  {
    id: "output-python-alias",
    label: "Python",
    code: code(`
a = [1, 2]
b = a
b.append(3)
print(a)`),
    answer: "[1, 2, 3]",
    why: "`b = a` no copia la lista: ambos nombres apuntan al mismo objeto. Para copiar, `b = a.copy()`.",
  },
  {
    id: "output-js-coercion",
    label: "JavaScript",
    code: code(`
console.log("5" + 3, "5" - 3);`),
    answer: "53 2",
    why: '`+` con un texto concatena; `-` solo existe para números, así que convierte "5" en 5.',
  },
  {
    id: "output-python-division-piso",
    label: "Python",
    code: code(`
print(7 // 2, -7 // 2)`),
    answer: "3 -4",
    why: "`//` redondea hacia abajo (hacia menos infinito), no hacia cero: -3.5 pasa a -4.",
  },
  {
    id: "output-python-truthy",
    label: "Python",
    code: code(`
print(bool(""), bool("0"))`),
    answer: "False True",
    why: 'Solo el texto vacío es falso; "0" es un texto con un carácter, así que es verdadero.',
  },
  {
    id: "output-js-var-closure",
    label: "JavaScript (Node)",
    code: code(`
for (var i = 0; i < 3; i++) {
  setTimeout(() => process.stdout.write(String(i)), 0);
}`),
    answer: "333",
    why: "`var` crea una sola variable para todo el bucle; cuando corren los `setTimeout`, ya vale 3. Con `let` imprimiría 012.",
  },
  {
    id: "output-python-default-mutable",
    label: "Python",
    code: code(`
def agregar(x, lista=[]):
    lista.append(x)
    return lista

agregar(1)
print(agregar(2))`),
    answer: "[1, 2]",
    why: "El valor por defecto `[]` se crea una sola vez, al definir la función, y se comparte entre llamadas.",
  },
  {
    id: "output-c-division-entera",
    label: "C",
    code: code(`
#include <stdio.h>

int main(void) {
    printf("%d", 7 / 2 * 2);
    return 0;
}`),
    answer: "6",
    why: "Entre enteros, `7 / 2` es 3 (se descarta la parte decimal) y 3 * 2 es 6.",
  },
  {
    id: "output-python-set",
    label: "Python",
    code: code(`
print(len({1, 2, 2, 3, 3, 3}))`),
    answer: "3",
    why: "Un conjunto (`set`) no guarda repetidos: quedan 1, 2 y 3.",
  },
  {
    id: "output-js-spread",
    label: "JavaScript",
    code: code(`
console.log([..."hola"].map((c) => c.toUpperCase()).join("-"));`),
    answer: "H-O-L-A",
    why: '`[..."hola"]` separa el texto en caracteres; luego se pasan a mayúsculas y se unen con guiones.',
  },
];

// ── Encuentra el bug ──────────────────────────────────────────────────────────────────

export const BUG_PUZZLES: BugPuzzle[] = [
  {
    id: "bug-python-binaria",
    label: "Python",
    code: code(`
def busqueda_binaria(arr, x):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == x:
            return mid
        elif arr[mid] < x:
            lo = mid
        else:
            hi = mid - 1
    return -1`),
    bugLine: 8,
    fix: "lo = mid + 1",
    why: "Si `lo = mid`, el rango puede dejar de achicarse y el bucle no termina. `mid` ya se descartó, así que el nuevo inicio es `mid + 1`.",
  },
  {
    id: "bug-js-promedio",
    label: "JavaScript",
    code: code(`
function promedio(notas) {
  let suma = 0;
  for (let i = 0; i <= notas.length; i++) {
    suma += notas[i];
  }
  return suma / notas.length;
}`),
    bugLine: 3,
    fix: "for (let i = 0; i < notas.length; i++) {",
    why: "Con `<=` se lee `notas[notas.length]`, que es `undefined`; sumarlo da `NaN`.",
  },
  {
    id: "bug-c-swap",
    label: "C",
    code: code(`
void intercambiar(int a, int b) {
    int tmp = a;
    a = b;
    b = tmp;
}

int main(void) {
    int x = 1, y = 2;
    intercambiar(x, y);
    printf("%d %d\\n", x, y);
    return 0;
}`),
    bugLine: 1,
    fix: "void intercambiar(int *a, int *b) { ... }  // y llamar intercambiar(&x, &y)",
    why: "C pasa los argumentos por valor: la función intercambia copias. Hay que recibir punteros.",
  },
  {
    id: "bug-sql-having",
    label: "SQL",
    code: code(`
SELECT c.nombre, AVG(m.nota) AS promedio
FROM matriculas m
JOIN cursos c ON c.id = m.curso_id
WHERE m.periodo = '2026-2'
  AND AVG(m.nota) > 14
GROUP BY c.nombre
ORDER BY promedio DESC;`),
    bugLine: 5,
    fix: "Quitarlo del WHERE y agregar HAVING AVG(m.nota) > 14 después del GROUP BY",
    why: "`WHERE` filtra filas antes de agrupar, así que no puede usar agregados como `AVG`. Para filtrar grupos se usa `HAVING`.",
  },
  {
    id: "bug-java-strings",
    label: "Java",
    code: code(`
Scanner sc = new Scanner(System.in);
String rol = sc.nextLine();
if (rol == "admin") {
    System.out.println("Bienvenido, admin");
} else {
    System.out.println("Acceso denegado");
}`),
    bugLine: 3,
    fix: 'if (rol.equals("admin")) {',
    why: "`==` compara referencias, no el contenido. El texto leído es otro objeto, así que la condición es falsa.",
  },
  {
    id: "bug-python-factorial",
    label: "Python",
    code: code(`
def factorial(n):
    """Devuelve n! para n >= 0."""
    if n == 0:
        return 1
    return n * factorial(n)

for i in range(5):
    print(i, factorial(i))`),
    bugLine: 5,
    fix: "return n * factorial(n - 1)",
    why: "La llamada recursiva no se acerca al caso base, así que nunca termina (RecursionError).",
  },
  {
    id: "bug-bash-asignacion",
    label: "Bash",
    code: code(`
#!/usr/bin/env bash
carpeta="respaldos"
fecha = $(date +%F)
mkdir -p "$carpeta"
tar -czf "$carpeta/notas-$fecha.tar.gz" notas/
echo "Listo: $carpeta/notas-$fecha.tar.gz"`),
    bugLine: 3,
    fix: "fecha=$(date +%F)",
    why: "En Bash no puede haber espacios alrededor del `=`: así se intenta ejecutar un comando llamado `fecha`.",
  },
  {
    id: "bug-js-filter-return",
    label: "JavaScript",
    code: code(`
const cursos = [
  { nombre: "ADA", creditos: 4 },
  { nombre: "IHC", creditos: 3 },
  { nombre: "Redes", creditos: 4 },
];

const pesados = cursos.filter((c) => {
  c.creditos >= 4;
});

console.log(pesados.length); // 0`),
    bugLine: 8,
    fix: "return c.creditos >= 4;",
    why: "Con llaves, la función flecha necesita `return`. Sin él devuelve `undefined` y `filter` descarta todo.",
  },
  {
    id: "bug-python-rango",
    label: "Python",
    code: code(`
def ultimos(lista, k):
    """Devuelve los últimos k elementos."""
    resultado = []
    for i in range(len(lista) - k, len(lista) + 1):
        resultado.append(lista[i])
    return resultado`),
    bugLine: 4,
    fix: "for i in range(len(lista) - k, len(lista)):",
    why: "`range` ya excluye el final; con `+ 1` el último índice es `len(lista)` y salta IndexError en la línea 5.",
  },
];
