# Ejemplo 01 — Objetos tipados

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/)

---

## ¿Qué problema resuelve?

Evitar objetos con campos faltantes o tipos incorrectos al modelar datos de negocio.

## Ejemplo

```typescript
type AccountStatus = "active" | "blocked";

const account: {
  id: string;
  ownerEmail: string;
  balance: number;
  status: AccountStatus;
  lastLoginAt?: Date;
} = {
  id: "acc_001",
  ownerEmail: "alex@example.com",
  balance: 1200,
  status: "active",
};

// account.balance = "1200"; // Error
// account.status = "paused"; // Error
```

## Idea clave

Los objetos tipados inline son rápidos para casos locales, pero si se reutilizan en varios archivos conviene moverlos a `interface` o `type`.
