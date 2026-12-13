import mongoose from "mongoose";

const carouselSlideSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, required: true },
  url: { type: String, required: true },
  order: { type: Number, required: true },
});

export const CarouselSlide = mongoose.model("CarouselSlide", carouselSlideSchema);
