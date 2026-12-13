import { Router } from "express";
import { listSponsors } from "../controllers/sponsorController.js";

const router = Router();

router.get("/", listSponsors);

export default router;
