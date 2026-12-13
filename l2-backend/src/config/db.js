import mongoose from "mongoose";

function assertCloudUri(uri) {
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Use a MongoDB Atlas connection string (mongodb+srv://...)."
    );
  }

  const isLocal = uri.includes("127.0.0.1") || uri.includes("localhost");
  if (isLocal) {
    throw new Error(
      "Local MongoDB is not used. Set MONGODB_URI to a MongoDB Atlas connection string."
    );
  }
}

export async function connectDb() {
  const uri = process.env.MONGODB_URI;
  assertCloudUri(uri);

  await mongoose.connect(uri);
  console.log(`Connected to MongoDB Atlas (${mongoose.connection.name})`);
}
