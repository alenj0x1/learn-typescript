# Práctica 04 — Inferencia vs anotación explícita

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](../examples/) · [Prácticas](.) · [Mi solución](../solutions/practice-04-inferencia-vs-anotacion.md)

---

## Objetivo

Decidir en cada caso si conviene **inferencia** o **anotación explícita**, justificando tu criterio.

---

## Enunciado

Para cada snippet abajo, responde en [solutions/practice-04-inferencia-vs-anotacion.md](../solutions/practice-04-inferencia-vs-anotacion.md):

1. ¿Usarías inferencia o anotación explícita?
2. ¿Por qué? (1–2 frases)

### Caso A
```typescript
const API_VERSION = "v1";
```

### Caso B
```typescript
let databaseUrl: string;
databaseUrl = process.env.DATABASE_URL ?? "postgres://localhost:5432/app";
```

### Caso C
```typescript
function sendAlert(recipient: string, priority: number): void {
  console.log(`Alert to ${recipient} [P${priority}]`);
}
```

### Caso D
```typescript
const middlewares = [];
middlewares.push(logRequest);
```

### Caso E
```typescript
function parseEnvFlag(value: string | undefined) {
  return value === "true";
}
```

**Bonus (opcional):** Para el Caso D, escribe la declaración corregida con el tipo adecuado para un array de funciones `(req: unknown) => void`.

---

## Criterio de éxito

El estudiante sabe que lo hizo bien cuando:
- Responde los 5 casos (A–E)
- Las justificaciones mencionan inferencia, inicialización, parámetros o arrays vacíos según corresponda
- El Caso D identifica el problema del array vacío sin tipo

---

## Dónde entregar

| Tipo | Ubicación |
|------|-----------|
| Respuesta escrita | [solutions/practice-04-inferencia-vs-anotacion.md](../solutions/practice-04-inferencia-vs-anotacion.md) |

---

## Pistas

1. Revisa la tabla comparativa en [Ejemplo 03](../examples/ejemplo-03-anotaciones-inferencia.md).
2. Parámetros de funciones exportadas casi siempre llevan tipo explícito.
