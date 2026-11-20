import { pool } from "./pool";

export interface Invoice {
  id: string;
  customerId: string;
  amountCents: number;
  status: "draft" | "sent" | "paid";
}

export async function getInvoice(id: string): Promise<Invoice | undefined> {
  const { rows } = await pool.query(
    "SELECT id, customer_id AS \"customerId\", amount_cents AS \"amountCents\", status FROM invoices WHERE id = $1",
    [id],
  );
  return rows[0];
}

export async function listInvoicesForCustomer(customerId: string): Promise<Invoice[]> {
  const { rows } = await pool.query(
    "SELECT id, customer_id AS \"customerId\", amount_cents AS \"amountCents\", status FROM invoices WHERE customer_id = $1 ORDER BY id",
    [customerId],
  );
  return rows;
}

const SORT_COLUMNS = { id: "id", amount: "amount_cents", status: "status" } as const;
export type InvoiceSort = keyof typeof SORT_COLUMNS;

export async function listInvoicesByStatus(
  customerId: string,
  status: Invoice["status"],
  sort: InvoiceSort = "id",
): Promise<Invoice[]> {
  const { rows } = await pool.query(
    "SELECT id, customer_id AS \"customerId\", amount_cents AS \"amountCents\", status FROM invoices WHERE customer_id = $1 AND status = $2 ORDER BY " + SORT_COLUMNS[sort],
    [customerId, status],
  );
  return rows;
}

export async function markPaid(id: string): Promise<void> {
  await pool.query("UPDATE invoices SET status = 'paid' WHERE id = $1", [id]);
}
