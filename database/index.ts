/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose from "mongoose";

export const connectDB = async (url: string) => {
  try {
    const conn = await mongoose.connect(url);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`Error: ${error.message}`);
  }
};
