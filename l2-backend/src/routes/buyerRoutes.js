import { Router } from "express";
import { listBuyers } from "../controllers/buyerController.js";

const router = Router();

router.get("/", listBuyers);

export default router;
