# Ejemplo 02 — Interfaces reutilizables

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/)

---

## ¿Qué problema resuelve?

Definir un contrato reutilizable para múltiples servicios que manejan usuarios.

## Ejemplo

```typescript
interface User {
  readonly id: string;
  email: string;
  role: "admin" | "member";
  phone?: string;
}

interface AdminUser extends User {
  permissions: string[];
}

function canManageBilling(user: AdminUser): boolean {
  return user.permissions.includes("billing:manage");
}
```

## Idea clave

Con `extends` heredas contratos sin duplicar estructura, y `readonly` protege propiedades críticas.
