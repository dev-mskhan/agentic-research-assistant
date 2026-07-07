import mongoose from "mongoose";
import { MongoClient } from "mongodb";
import "dotenv/config";

const uri = process.env.MONGODB_URI as string;

export const nativeClient = new MongoClient(uri);
export let nativeDb: ReturnType<MongoClient["db"]>;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}`);

    await nativeClient.connect();
    nativeDb = nativeClient.db();
    console.log("Native MongoDB client connected");

    return conn;
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

export default connectDB;
