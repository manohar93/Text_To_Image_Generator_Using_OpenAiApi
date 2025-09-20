import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on('connected', () => {
    console.log("MongoDB event: connected");
  });

  mongoose.connection.on('error', (err) => {
    console.error("MongoDB event: error", err.message);
  });

  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/imagify`);
    console.log("MongoDB connected via connect()");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
  }
};

export default connectDB;