import { Router } from "express";
import { listCarousel } from "../controllers/carouselController.js";

const router = Router();

router.get("/", listCarousel);

export default router;
