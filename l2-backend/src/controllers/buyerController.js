import { Purchase } from "../models/Purchase.js";
import { sendPage } from "../utils/apiResponse.js";
import { readPage } from "../utils/pagination.js";
import { toBuyer } from "../utils/purchaseView.js";

export async function listBuyers(req, res, next) {
  try {
    const { page, size } = readPage(req.query);
    const [purchases, total] = await Promise.all([
      Purchase.find()
        .sort({ id: 1 })
        .skip(page * size)
        .limit(size)
        .select("name email product -_id")
        .lean(),
      Purchase.countDocuments(),
    ]);

    sendPage(res, {
      data: purchases.map(toBuyer),
      total,
      page,
      size,
    });
  } catch (error) {
    next(error);
  }
}
