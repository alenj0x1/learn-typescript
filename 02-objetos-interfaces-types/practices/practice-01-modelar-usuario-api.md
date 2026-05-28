# Práctica 01 — Modelar un usuario de API

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Prácticas](.) · [Mi solución](../solutions/practice-01-modelar-usuario-api.md)

---

## Objetivo

Definir un contrato de usuario claro y coherente para backend, justificando decisiones de modelado (`readonly`, opcionales y literales).

---

## Contexto del problema

Vas a exponer un endpoint `GET /users/:id`. El equipo de frontend depende de tu contrato de usuario para renderizar perfil y permisos. Si el contrato es ambiguo, aparecen bugs en cascada.

## Enunciado

Modela el tipo de un usuario para API con estos requisitos mínimos:
- `id` (string, readonly)
- `email` (string)
- `role` (`"admin"` o `"member"`)
- `lastLoginAt` opcional (`string` ISO)

Luego completa estas entregas:
1. Una `interface` llamada `ApiUser`
2. Un ejemplo de objeto válido
3. Dos ejemplos comentados de objeto inválido con una explicación breve (uno por `role` inválido y otro por violar `readonly`)
4. Una mini-justificación (3-5 líneas) de por qué elegiste `interface` en vez de tipo inline

---

## Restricciones

- No usar `any`.
- No eliminar propiedades obligatorias.
- Mantener el enfoque en contrato de API (no agregar lógica de negocio extra).

## Criterio de éxito

- Usas `readonly` correctamente
- Marcas opcionalidad correctamente
- Demuestras que comprendes restricciones de literales
- Los ejemplos inválidos explican con precisión el error de tipos esperado
- La justificación de diseño es coherente y concreta

## Dónde entregar

[solutions/practice-01-modelar-usuario-api.md](../solutions/practice-01-modelar-usuario-api.md)

---

## Pistas (de menor a mayor ayuda)

1. Piensa si `id` debería cambiar alguna vez después de crear el usuario.
2. Para `role`, usa uniones de literales, no `string`.
3. Si dudas en opcionalidad, pregúntate: "¿este campo existe siempre al crear el usuario?"
