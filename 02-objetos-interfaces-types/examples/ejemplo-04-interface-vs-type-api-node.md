# Ejemplo 04 — Interface vs type en API Node

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/)

---

## ¿Qué problema resuelve?

Elegir correctamente entre `interface` y `type` en una API de Node.js.

## Ejemplo

```typescript
interface CreateOrderPayload {
  userId: string;
  items: Array<{ sku: string; qty: number }>;
}

interface OrderEntity {
  id: string;
  total: number;
  status: "pending" | "paid";
}

type CreateOrderResponse =
  | { ok: true; order: OrderEntity }
  | { ok: false; reason: "INVALID_INPUT" | "OUT_OF_STOCK" };
```

## Idea clave

`interface` funciona muy bien para payloads y entidades; `type` suele ser mejor para respuestas en forma de unión.
