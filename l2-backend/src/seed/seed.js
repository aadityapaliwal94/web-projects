import "dotenv/config";
import mongoose from "mongoose";
import { connectDb } from "../config/db.js";
import { CarouselSlide } from "../models/CarouselSlide.js";
import { Product } from "../models/Product.js";
import { Sponsor } from "../models/Sponsor.js";
import { carouselSlides, products, sponsors } from "./data.js";

function withOrder(items) {
  return items.map((item, order) => ({ ...item, order }));
}

try {
  await connectDb();

  await CarouselSlide.deleteMany({});
  await Product.deleteMany({});
  await Sponsor.deleteMany({});

  await CarouselSlide.insertMany(withOrder(carouselSlides));
  await Product.insertMany(withOrder(products));
  await Sponsor.insertMany(withOrder(sponsors));

  console.log(
    `Seeded ${carouselSlides.length} carousel slides, ${products.length} products, ${sponsors.length} sponsors`
  );
} catch (error) {
  console.error("Seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
