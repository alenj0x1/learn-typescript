# Ejemplo 03 — Anotaciones e inferencia

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/) · [Mis soluciones](../solutions/) · [Playground](../playground/)

---

## ¿Qué problema resuelve este ejemplo?

Decidir cuándo escribir tipos a mano y cuándo dejar que TypeScript los deduzca — equilibrio clave en código profesional.

---

## Inferencia en variables

```typescript
// TS infiere: string
let framework = "Node.js";

// TS infiere: number
const defaultPort = 3000;

// TS infiere: boolean
const debug = false;

// TS infiere: string literal "development"
const env = "development" as const; // const assertion — ver Módulo 03
```

Si intentas reasignar un tipo incompatible, falla:

```typescript
let framework = "Node.js";
// framework = 42; // Error: Type 'number' is not assignable to type 'string'
```

---

## Cuándo anotar explícitamente

### Variable sin valor inicial

```typescript
let connectionString: string;
connectionString = process.env.DATABASE_URL ?? "localhost";
```

Sin anotación, TS no puede inferir y con `strict` exige tipo o inicialización.

### Parámetros de funciones

```typescript
function formatLog(level: string, message: string): string {
  return `[${level}] ${message}`;
}
```

En código laboral: **siempre tipar parámetros**.

### Retorno explícito en funciones públicas

```typescript
function getMaxConnections(): number {
  return 100;
}
```

Ayuda a detectar si cambias el retorno por error:

```typescript
function getMaxConnections(): number {
  return "100"; // Error TS2322
}
```

---

## Inferencia en retorno de funciones

TypeScript puede inferir el retorno si no lo anotas:

```typescript
function double(n: number) {
  return n * 2; // inferido: number
}
```

En funciones internas/privadas está bien omitir retorno. En APIs exportadas, anótalo.

---

## Arrays — inferencia estrecha vs amplia

```typescript
// Inferido: number[]
const ports = [3000, 8080, 4000];

// Inferido: never[] — array vacío sin tipo
const tags = [];
// tags.push("api"); // Error con strict — no sabe qué tipo acepta

// Solución: anotar
const tags: string[] = [];
tags.push("api"); // OK
```

---

## Comparación práctica

| Situación | Recomendación |
|-----------|---------------|
| `const x = 5` | Inferencia |
| `let x; x = ...` | Anotación explícita |
| Parámetro de función | Anotación explícita |
| Variable local obvia | Inferencia |
| Array vacío `[]` | Anotación explícita |
| Función exportada/API | Anotar parámetros y retorno |

---

## Ejemplo integrado — servicio de configuración

```typescript
const DEFAULT_HOST = "localhost"; // inferido string literal

let serverHost: string; // debe anotarse — sin init
serverHost = DEFAULT_HOST;

function parsePort(raw: string): number {
  const parsed = Number(raw);
  if (Number.isNaN(parsed)) {
    return 3000;
  }
  return parsed;
}

const port = parsePort(process.env.PORT ?? "3000"); // port: number (inferido)
```

Este patrón lo repetirás en Node: leer env vars (strings), parsear a tipos concretos (numbers, booleans).
