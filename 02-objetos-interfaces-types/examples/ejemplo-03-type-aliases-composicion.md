# Ejemplo 03 — Type aliases y composición

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/)

---

## ¿Qué problema resuelve?

Componer tipos para representar estados de respuesta de una API sin duplicación.

## Ejemplo

```typescript
type ApiMeta = {
  requestId: string;
  timestamp: string;
};

type Success<T> = ApiMeta & {
  ok: true;
  data: T;
};

type Failure = ApiMeta & {
  ok: false;
  error: string;
};

type ApiResponse<T> = Success<T> | Failure;
```

## Idea clave

Los `type aliases` son especialmente potentes para uniones (`|`) e intersecciones (`&`).
