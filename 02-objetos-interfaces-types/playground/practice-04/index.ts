// TODO: Create these types:
// - ApiMeta
// - Success<T>
// - Failure
// - ApiResponse<T>
// Then implement parseUserResponse with narrowing by "ok".

type User = { id: string; email: string };

function parseUserResponse(raw: unknown): string {
  // TODO: replace this placeholder after creating ApiResponse<User>
  return JSON.stringify(raw);
}

const mockSuccess = {
  requestId: "req_1",
  timestamp: new Date().toISOString(),
  ok: true,
  data: { id: "u1", email: "alex@example.com" } as User,
};

console.log(parseUserResponse(mockSuccess));

export {};
