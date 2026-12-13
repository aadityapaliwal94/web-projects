import { Purchase } from "../models/Purchase.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { toInvoice } from "../utils/purchaseView.js";

const EMAIL_PATTERN = /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/;

function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

export async function createPurchase(req, res, next) {
  try {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
    const product =
      typeof req.body?.product === "string" ? req.body.product.trim() : "";

    if (!name) {
      throw badRequest("Please enter a name");
    }
    if (!EMAIL_PATTERN.test(email)) {
      throw badRequest("Please enter a correct email");
    }
    if (!product) {
      throw badRequest("Please enter a product");
    }

    const latest = await Purchase.findOne().sort({ id: -1 }).select("id").lean();
    const purchase = await Purchase.create({
      id: (latest?.id ?? 0) + 1,
      name,
      email,
      product,
      date: new Date(),
      status: "purchased",
    });

    sendSuccess(res, toInvoice(purchase), 201);
  } catch (error) {
    next(error);
  }
}
