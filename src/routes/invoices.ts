import { Router } from "express";
import { InvoiceSort, getInvoice, listInvoicesByStatus, listInvoicesForCustomer, markPaid } from "../db/invoices";
import { log } from "../lib/logger";

export const invoices = Router();

invoices.get("/invoices/:id", async (req, res) => {
  const invoice = await getInvoice(req.params.id);
  if (!invoice) {
    log("warn", "invoice not found", { id: req.params.id });
    return res.status(404).json({ error: "not_found" });
  }
  res.json(invoice);
});

invoices.get("/customers/:customerId/invoices", async (req, res) => {
  const status = req.query.status;
  if (status === undefined) {
    return res.json(await listInvoicesForCustomer(req.params.customerId));
  }
  if (status !== "draft" && status !== "sent" && status !== "paid") {
    return res.status(400).json({ error: "invalid_status" });
  }
  const sort = req.query.sort ?? "id";
  if (sort !== "id" && sort !== "amount" && sort !== "status") {
    return res.status(400).json({ error: "invalid_sort" });
  }
  res.json(await listInvoicesByStatus(req.params.customerId, status, sort as InvoiceSort));
});

invoices.post("/invoices/:id/pay", async (req, res) => {
  await markPaid(req.params.id);
  log("info", "invoice payed", { id: req.params.id });
  res.status(204).end();
});
