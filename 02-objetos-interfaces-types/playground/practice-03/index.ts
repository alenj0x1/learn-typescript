// TODO: Refactor repeated inline object types into shared interfaces:
// - Customer
// - Invoice
// - PaymentResult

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
