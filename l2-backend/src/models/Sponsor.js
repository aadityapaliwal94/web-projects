import mongoose from "mongoose";

const sponsorSchema = new mongoose.Schema({
  title: { type: String, required: true },
  url: { type: String, required: true },
  price: { type: Number, required: true },
  order: { type: Number, required: true },
});

export const Sponsor = mongoose.model("Sponsor", sponsorSchema);
