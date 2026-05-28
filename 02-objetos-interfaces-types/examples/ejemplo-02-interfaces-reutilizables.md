# Ejemplo 02 — Interfaces reutilizables

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/)

---

## ¿Qué problema resuelve?

Definir contratos reutilizables para distintos servicios sin repetir tipos inline por todo el proyecto.

---

## Caso real

Tienes varios casos de uso de usuarios: login, permisos, facturación y auditoría. Si cada función define su propio objeto inline, el mantenimiento se vuelve caro y confuso.

---

## Paso 1 — Contrato base de dominio

```typescript
interface User {
  readonly id: string;
  email: string;
  role: "admin" | "member";
  phone?: string;
}
```

Esto crea una "fuente de verdad" para cualquier parte que trabaje con usuarios.

---

## Paso 2 — Extensión para escenarios específicos

```typescript
interface AdminUser extends User {
  permissions: string[];
}

function canManageBilling(user: AdminUser): boolean {
  return user.permissions.includes("billing:manage");
}
```

`extends` permite heredar el contrato base y agregar capacidad específica sin duplicar campos.

---

## Paso 3 — Validación mental con ejemplos

```typescript
const admin: AdminUser = {
  id: "u1",
  email: "admin@company.com",
  role: "admin",
  permissions: ["billing:manage", "users:write"],
};

// admin.id = "otro"; // Error por readonly
// admin.role = "owner"; // Error: literal inválido
```

---

## Error común

Definir la misma estructura de `User` en varias funciones.  
Resultado: cambios de negocio obligan a editar múltiples firmas y se introducen inconsistencias.

---

## Idea clave

Usa `interface` para entidades del dominio que son reutilizables y evolucionan. Te da claridad para enseñar, mejor lectura para el equipo y menos deuda técnica.
