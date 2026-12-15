import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { sendSuccess } from "../utils/apiResponse.js";

function unauthorized(message) {
  const error = new Error(message);
  error.status = 401;
  return error;
}

export async function login(req, res, next) {
  try {
    const email =
      typeof req.body?.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body?.password === "string" ? req.body.password : "";

    const invalid = unauthorized("Invalid email or password");

    if (!email || !password) {
      throw invalid;
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw invalid;
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      throw invalid;
    }

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, {
      subject: user.id,
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

    sendSuccess(res, { token, email: user.email });
  } catch (error) {
    next(error);
  }
}

export function me(req, res) {
  sendSuccess(res, { email: req.user.email });
}
