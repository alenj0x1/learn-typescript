# Ejemplo 03 — Type aliases y composición

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/)

---

## ¿Qué problema resuelve?

Modelar respuestas de API con estados distintos (`success`/`failure`) sin duplicar campos comunes y con tipado seguro al consumirlas.

---

## Caso real

Tu endpoint siempre devuelve `requestId` y `timestamp`, pero cambia el cuerpo según éxito o error. Si no compones tipos, terminas repitiendo estructura y abriendo puertas a inconsistencias.

---

## Paso 1 — Extraer metadatos comunes

```typescript
type ApiMeta = {
  requestId: string;
  timestamp: string;
};
```

---

## Paso 2 — Componer estados con intersección

```typescript
type Success<T> = ApiMeta & {
  ok: true;
  data: T;
};

type Failure = ApiMeta & {
  ok: false;
  error: string;
};
```

`&` agrega campos de `ApiMeta` a cada variante.

---

## Paso 3 — Unificar con unión discriminada

```typescript
type ApiResponse<T> = Success<T> | Failure;
```

Con `ok: true | false` tienes un discriminante claro para narrowing.

---

## Consumo seguro (narrowing)

```typescript
type User = { id: string; email: string };

function formatResponse(response: ApiResponse<User>): string {
  if (response.ok) {
    return `User ${response.data.email} [${response.requestId}]`;
  }
  return `Error: ${response.error} [${response.requestId}]`;
}
```

---

## Edge case importante para evitar bugs

```typescript
const invalid: ApiResponse<{ id: string }> = {
  requestId: "req_123",
  timestamp: new Date().toISOString(),
  ok: true,
  // error: "boom", // Error: estado ok=true no lleva error
  data: { id: "u1" },
};
```

La unión discriminada evita mezclar propiedades de estados incompatibles.

---

## Idea clave

`type` + composición (`|` y `&`) es la forma más limpia de representar contratos que varían por estado en APIs Node.
