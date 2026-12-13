import { Product } from "../models/Product.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function listProducts(_req, res, next) {
  try {
    const data = await Product.find()
      .sort({ order: 1 })
      .select("title desc url price -_id")
      .lean();
    sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
}
