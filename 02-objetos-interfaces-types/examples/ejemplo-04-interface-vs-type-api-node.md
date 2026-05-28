# Ejemplo 04 — Interface vs type en API Node

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/)

---

## ¿Qué problema resuelve?

Tomar decisiones consistentes sobre cuándo usar `interface` y cuándo `type` en contratos de una API real.

---

## Caso real

Vas a implementar `POST /orders`. Tienes:
- payload de entrada,
- entidad persistida,
- respuesta con dos estados (éxito/error).

Si eliges mal la herramienta de tipos, el código queda menos legible y cuesta más mantenerlo.

---

## Paso 1 — Entidades y payload con `interface`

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
```

`interface` comunica bien "modelo de dominio" y favorece extensión futura.

---

## Paso 2 — Respuesta variante con `type`

```typescript
type CreateOrderResponse =
  | { ok: true; order: OrderEntity }
  | { ok: false; reason: "INVALID_INPUT" | "OUT_OF_STOCK" };
```

`type` es más natural para una unión de estados mutuamente excluyentes.

---

## Paso 3 — Consumo con narrowing

```typescript
function handleCreateOrderResponse(response: CreateOrderResponse): string {
  if (response.ok) {
    return `Order ${response.order.id} creada`;
  }
  return `No se pudo crear: ${response.reason}`;
}
```

---

## Errores frecuentes

1. Usar `interface` para modelar una unión compleja de estados.
2. Usar `type` para todo sin criterio y perder semántica de dominio.
3. No usar discriminante (`ok`) y terminar con checks ambiguos.

---

## Idea clave

Piensa así: `interface` para "qué objeto del dominio tengo", `type` para "cómo varía ese objeto según estado/composición".
