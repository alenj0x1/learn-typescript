// Práctica 04 — Composición de respuestas API
// Objetivo: usar type aliases + union/intersection para modelar éxito/error.
// Estrategia recomendada: metadatos comunes -> estados -> unión final.

// TODO 1: Crea estos tipos:
// - ApiMeta
// - Success<T>
// - Failure
// - ApiResponse<T>

// TODO 2: Implementa parseUserResponse con narrowing por `ok`.
// - Si ok === true, usa response.data
// - Si ok === false, usa response.error
// Evita casts forzados.

type User = { id: string; email: string };

function parseUserResponse(raw: unknown): string {
  // TODO 3: Reemplaza este placeholder cuando ya tengas ApiResponse<User>
  return JSON.stringify(raw);
}

const mockSuccess = {
  requestId: "req_1",
  timestamp: new Date().toISOString(),
  ok: true,
  data: { id: "u1", email: "alex@example.com" } as User,
};

// TODO 4: Crea también mockFailure con el mismo meta y estado ok: false.
// Luego imprime parseUserResponse(mockSuccess) y parseUserResponse(mockFailure).

console.log(parseUserResponse(mockSuccess));

export {};
