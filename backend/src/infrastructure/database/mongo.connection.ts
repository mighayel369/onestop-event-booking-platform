import mongoose from "mongoose";

import { env } from "../../config/env.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

export const connectDB = async (): Promise<void> => {
    try {
        const mongoURI = env.MONGO_URI;

        if (!mongoURI) {
            throw new Error(ERROR_MESSAGES.MONGO_URI_MISSING);
        }

        await mongoose.connect(mongoURI);

        console.log("MongoDB Atlas connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};