import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler.js";
import carouselRoutes from "./routes/carouselRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import sponsorRoutes from "./routes/sponsorRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: 200, message: "ok" });
});

app.use("/api/carousel", carouselRoutes);
app.use("/api/products", productRoutes);
app.use("/api/sponsors", sponsorRoutes);

app.use(errorHandler);

export default app;
