# Ejemplo 02 — Tipos primitivos

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/) · [Mis soluciones](../solutions/) · [Playground](../playground/)

---

## ¿Qué problema resuelve este ejemplo?

Modelar datos de un usuario de backend con los tipos primitivos correctos — base para cualquier servicio Node.js.

---

## Declaraciones básicas

```typescript
const userName: string = "Alejandro";
const employeeId: number = 1042;
const isAdmin: boolean = false;
```

Usar `const` cuando el valor no cambia. TypeScript infiere el tipo, pero la anotación explícita documenta la intención en APIs públicas.

---

## null y undefined con strictNullChecks

Con `"strict": true` en `tsconfig.json`, `null` y `undefined` son tipos separados:

```typescript
let displayName: string = "Alejandro";
// displayName = null;        // Error
// displayName = undefined;   // Error

let legalName: string | null = null;  // OK — puede ser string o null
legalName = "Alejandro García";

let nickname: string | undefined;     // OK — undefined hasta asignar
nickname = "alex";
```

**Convención laboral:**
- `null` → ausencia intencional ("no tiene apellido legal")
- `undefined` → no inicializado o no proporcionado

---

## number en JavaScript/TypeScript

No hay `int` ni `float` separados — todo es `number`:

```typescript
const port: number = 3000;
const price: number = 19.99;
const hexColor: number = 0xff6600;
const binary: number = 0b1010;
```

Cuidado con precisión flotante (igual que JS):

```typescript
0.1 + 0.2; // 0.30000000000000004
```

---

## string — tres formas de literales

```typescript
const single: string = 'Node.js';
const double: string = "TypeScript";
const template: string = `Puerto: ${3000}`;
```

---

## boolean — no confundir con truthy/falsy

```typescript
const isProduction: boolean = process.env.NODE_ENV === "production";

// Evitar asignar valores "truthy" a boolean explícito
const hasAccess: boolean = Boolean(userRole); // conversión explícita
```

---

## Caso edge: NaN es number

```typescript
const result: number = NaN; // typeof NaN === "number" en JS
```

Si necesitas validar números reales, usa `Number.isNaN()` en runtime.

---

## Tabla de referencia rápida

| Variable | Tipo | Valores válidos | Valores inválidos (strict) |
|----------|------|-----------------|---------------------------|
| `name` | `string` | `"texto"` | `42`, `null`* |
| `count` | `number` | `0`, `3.14` | `"3"` |
| `active` | `boolean` | `true`, `false` | `"true"` |
| `alias` | `string \| null` | `"x"`, `null` | `undefined`* |

\* A menos que declares `| null` o `| undefined`
