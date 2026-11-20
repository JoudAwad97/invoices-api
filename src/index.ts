import express from "express";
import { invoices } from "./routes/invoices";
import { log } from "./lib/logger";

const app = express();
app.use(express.json());
app.use(invoices);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => log("info", "invoices-api listening", { port }));
