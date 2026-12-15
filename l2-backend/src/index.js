import "dotenv/config";
import app from "./app.js";
import { connectDb } from "./config/db.js";
import { assertAuthConfig, ensureAdmin } from "./config/ensureAdmin.js";

const port = Number(process.env.PORT) || 4000;

try {
  assertAuthConfig();
  await connectDb();
  await ensureAdmin();
  app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
} catch (error) {
  console.error("Failed to start API:", error.message);
  process.exit(1);
}
