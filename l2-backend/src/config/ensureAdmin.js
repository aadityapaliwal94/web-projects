import bcrypt from "bcryptjs";
import { User } from "../models/User.js";

export function assertAuthConfig() {
  const missing = ["JWT_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD"].filter(
    (name) => !process.env[name]
  );
  if (missing.length > 0) {
    throw new Error(
      `Auth is not configured. Set ${missing.join(", ")} in .env.`
    );
  }
}

export async function ensureAdmin() {
  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) {
    return;
  }

  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
  await User.create({ email, passwordHash });
  console.log(`Created admin user ${email}`);
}
