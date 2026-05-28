# Ejemplo 01 — Objetos tipados

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/)

---

## ¿Qué problema resuelve?

Evitar errores al crear objetos de dominio (campos faltantes, tipos incorrectos o valores inválidos) en código backend.

---

## Caso real

Estás modelando una cuenta interna para un servicio de facturación. Si el contrato del objeto es ambiguo, puedes terminar guardando estado inválido y romper reportes financieros.

---

## Paso 1 — Objeto inline mínimo

```typescript
type AccountStatus = "active" | "blocked";

const account: {
  id: string;
  ownerEmail: string;
  balance: number;
  status: AccountStatus;
} = {
  id: "acc_001",
  ownerEmail: "alex@example.com",
  balance: 1200,
  status: "active",
};
```

**Qué asegura este contrato:**
- `id`, `ownerEmail`, `balance` y `status` son obligatorios.
- `status` no acepta cualquier string, solo `"active"` o `"blocked"`.

---

## Paso 2 — Evolución con opcional y readonly

```typescript
type AccountStatus = "active" | "blocked";

const account: {
  readonly id: string;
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
```

**Decisiones de diseño:**
- `readonly id`: evita reasignaciones accidentales de identidad.
- `lastLoginAt?`: modela que ese dato puede no existir al crear la cuenta.

---

## Paso 3 — Errores frecuentes (intencionales)

```typescript
// account.balance = "1200";   // Error: string no es number
// account.status = "paused";  // Error: literal inválido
// account.id = "acc_999";     // Error: readonly
```

---

## Edge case útil en proyectos reales

```typescript
const draftAccount: {
  id: string;
  ownerEmail: string;
  balance: number;
  status: "active" | "blocked";
  lastLoginAt?: Date;
} = {
  id: "acc_002",
  ownerEmail: "new@example.com",
  balance: 0,
  status: "active",
};

if (draftAccount.lastLoginAt) {
  console.log(draftAccount.lastLoginAt.toISOString());
}
```

La propiedad opcional obliga a comprobar existencia antes de usar métodos del valor.

---

## Idea clave

Los objetos inline son perfectos para empezar rápido en contexto local. Cuando el shape se reutiliza o crece, extrae a `interface` o `type` para no duplicar contratos.
