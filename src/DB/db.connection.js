import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const uri = process.env.CONNECTION_URI_LOCAL;
    await mongoose.connect(uri);
    console.log("DB connection successfully");
  } catch (error) {
    console.log("DB connection failed", error.message);
  }
};

export default connectDb;
