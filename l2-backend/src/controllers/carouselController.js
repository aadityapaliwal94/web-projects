import { CarouselSlide } from "../models/CarouselSlide.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function listCarousel(_req, res, next) {
  try {
    const data = await CarouselSlide.find()
      .sort({ order: 1 })
      .select("title desc url -_id")
      .lean();
    sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
}
