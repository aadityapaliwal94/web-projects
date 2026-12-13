import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  product: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  status: { type: String, required: true, default: "purchased" },
});

export const Purchase = mongoose.model("Purchase", purchaseSchema);
