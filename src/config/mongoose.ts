import mongoose from "mongoose";
import { env } from "./env.js";

let isDatabaseConnected = false;

const connectToDB = async () => {
  console.log("Connecting to MongoDB...");

  if (isDatabaseConnected) {
    console.log("Connected to MongoDB");
    return;
  }

  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(env.MONGO_DB_URI);
    isDatabaseConnected = true;
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);

    throw new Error("Issue in connecting Database. Please try later");
  }
};

mongoose.connection.on("disconnected", () => {
  isDatabaseConnected = false;
  console.log("Disconnected from MongoDB");
});

export default connectToDB;
