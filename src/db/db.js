import mongoose from "mongoose";
import config from "../config/config.js";

export const connectDB = async () => {
    mongoose.connect(config.MONGO_URI).then(() => {
        console.log('Connected to MongoDB');
    }).catch((err) => {
        console.error('Error connecting to MongoDB:', err);
    });
}

export default connectDB;