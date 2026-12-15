import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler.js";
import { requireAuth } from "./middleware/requireAuth.js";
import authRoutes from "./routes/authRoutes.js";
import carouselRoutes from "./routes/carouselRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import sponsorRoutes from "./routes/sponsorRoutes.js";
import purchaseRoutes from "./routes/purchaseRoutes.js";
import buyerRoutes from "./routes/buyerRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Not allowed by CORS"));
    },
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: 200, message: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/carousel", carouselRoutes);
app.use("/api/products", productRoutes);
app.use("/api/sponsors", sponsorRoutes);
app.use("/api/purchases", purchaseRoutes);
app.use("/api/buyers", requireAuth, buyerRoutes);
app.use("/api/invoices", requireAuth, invoiceRoutes);

app.use(errorHandler);

export default app;
