import { Router } from "express";
import { getInvoice, listInvoicesForCustomer, markPaid } from "../db/invoices";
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
  res.json(await listInvoicesForCustomer(req.params.customerId));
});

invoices.post("/invoices/:id/pay", async (req, res) => {
  await markPaid(req.params.id);
  log("info", "invoice payed", { id: req.params.id });
  res.status(204).end();
});
