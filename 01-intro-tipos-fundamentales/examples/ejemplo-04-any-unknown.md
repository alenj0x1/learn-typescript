# Ejemplo 04 — any vs unknown

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/) · [Mis soluciones](../solutions/) · [Playground](../playground/)

---

## ¿Qué problema resuelve este ejemplo?

Manejar datos cuyo tipo no conoces al escribir el código (JSON parseado, librerías sin tipos) sin desactivar por completo la seguridad de TypeScript.

---

## El problema con `any`

```typescript
function processPayload(payload: any) {
  payload.trim();           // TS no se queja
  payload.nonExistent();    // TS no se queja
  return payload * 2;       // TS no se queja
}

processPayload("hello");    // Runtime error en .nonExistent()
processPayload(10);         // 20 — funciona
```

`any` **desactiva** el checker. Es útil solo como migración temporal de JS → TS.

---

## La alternativa segura: `unknown`

```typescript
function processPayload(payload: unknown) {
  // payload.trim(); // Error: Object is of type 'unknown'

  if (typeof payload === "string") {
    return payload.trim();
  }

  if (typeof payload === "number") {
    return payload * 2;
  }

  throw new Error("Unsupported payload type");
}
```

`unknown` obliga a **estrechar** el tipo antes de usarlo (narrowing — Módulo 03).

---

## Caso real: JSON.parse

`JSON.parse` devuelve `any` por defecto en tipos antiguos; en strict conviene tratarlo como desconocido:

```typescript
const raw = '{"name": "Alejandro", "role": "dev"}';
const data: unknown = JSON.parse(raw);

// data.name; // Error

if (
  typeof data === "object" &&
  data !== null &&
  "name" in data &&
  typeof (data as { name: unknown }).name === "string"
) {
  const userName = (data as { name: string }).name;
  console.log(userName);
}
```

En módulos avanzados usarás interfaces y validadores (Zod) para esto de forma más limpia.

---

## Regla práctica para backend

| Tipo | Cuándo usarlo |
|------|---------------|
| Tipo concreto (`string`, interfaces) | Datos que controlas |
| `unknown` | Datos externos (HTTP, JSON, user input) |
| `any` | Migración legacy — marcar con TODO para eliminar |

---

## Desactivar any implícito

Con `strict: true`, esto falla:

```typescript
function log(message) {
  // Error TS7006: Parameter 'message' implicitly has an 'any' type
  console.log(message);
}
```

Solución: tipar el parámetro.

```typescript
function log(message: string): void {
  console.log(message);
}
```

`void` significa "esta función no retorna un valor útil".
