import dotenv from "dotenv"
dotenv.config()
import mongoose from "mongoose";

const MONGO_URL = process.env.MONGODB_URI;
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MONGO CHAT DB CONNECTION SUCCESSFULL");
  } catch (error) {
    console.error("MONGO ERROR:", error.message);
    process.exit(1);
  }
};

export default connectDB;
