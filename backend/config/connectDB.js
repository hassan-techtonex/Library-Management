import mongoose from "mongoose";
import { seed } from "./seeding.js";
const connectDB = async () => {
  try {
    await mongoose
      .connect(process.env.DATABASE_PATH || "mongodb://localhost:27017/bookDB")
      .then(() => {
        seed();
        console.log("DB Connected");
      });
  } catch (error) {
    console.log("errorDB", error);
  }
};

export default connectDB;
