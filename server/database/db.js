import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Database connected successfully: ${mongoose.connection.host}`);
  } catch (error) {
    console.log("Something went wrong: ", error.message);
  }
};
