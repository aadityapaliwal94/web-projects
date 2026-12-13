import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, required: true },
  url: { type: String, required: true },
  price: { type: Number, required: true },
  order: { type: Number, required: true },
});

export const Product = mongoose.model("Product", productSchema);
