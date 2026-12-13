import { Router } from "express";
import { listInvoices, listTopProducts } from "../controllers/invoiceController.js";

const router = Router();

router.get("/top-products", listTopProducts);
router.get("/", listInvoices);

export default router;
