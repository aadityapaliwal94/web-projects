import { Purchase } from "../models/Purchase.js";
import { sendPage, sendSuccess } from "../utils/apiResponse.js";
import { readPage } from "../utils/pagination.js";
import { toInvoice } from "../utils/purchaseView.js";

export async function listInvoices(req, res, next) {
  try {
    const { page, size } = readPage(req.query);
    const [purchases, total] = await Promise.all([
      Purchase.find()
        .sort({ id: -1 })
        .skip(page * size)
        .limit(size)
        .select("id product email date status -_id")
        .lean(),
      Purchase.countDocuments(),
    ]);

    sendPage(res, {
      data: purchases.map(toInvoice),
      total,
      page,
      size,
    });
  } catch (error) {
    next(error);
  }
}

export async function listTopProducts(_req, res, next) {
  try {
    const data = await Purchase.aggregate([
      { $group: { _id: "$product", count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 3 },
      { $project: { _id: 0, product: "$_id", count: 1 } },
    ]);

    sendSuccess(res, data);
  } catch (error) {
    next(error);
  }
}
