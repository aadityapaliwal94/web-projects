import { Sponsor } from "../models/Sponsor.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function listSponsors(_req, res, next) {
  try {
    const data = await Sponsor.find()
      .sort({ order: 1 })
      .select("title url price -_id")
      .lean();
    sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
}
