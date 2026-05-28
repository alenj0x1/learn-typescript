// Práctica 03 — Refactor a interfaces
// Objetivo: eliminar tipos inline repetidos y mejorar mantenibilidad.
// Pista: identifica primero estructuras repetidas antes de escribir interfaces.

// TODO 1: Crea interfaces compartidas:
// - Customer
// - Invoice
// - PaymentResult
// Mantén nombres de funciones y comportamiento runtime.

// TODO 2: Reemplaza tipos inline en las firmas de funciones por interfaces.
// Nota: no cambies la forma final de los objetos retornados.

// TODO 3: Deja un comentario corto explicando por qué el refactor
// hace el código más fácil de escalar.

function buildInvoice(customer: { id: string; email: string }, total: number) {
  return {
    invoiceId: `inv_${customer.id}`,
    customer,
    total,
  };
}

function processPayment(input: { amount: number; currency: "USD" | "EUR" }) {
  return {
    ok: true as const,
    paidAmount: input.amount,
    currency: input.currency,
  };
}

const invoice = buildInvoice({ id: "u1", email: "a@b.com" }, 120);
const result = processPayment({ amount: invoice.total, currency: "USD" });

console.log({ invoice, result });

export {};
