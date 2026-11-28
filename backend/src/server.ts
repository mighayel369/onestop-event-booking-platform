import app from "./app.js";
import { connectDB } from "./infrastructure/database/mongo.connection.js";
import { env } from "./config/env.js";

const startServer = async (): Promise<void> => {
    try {
        await connectDB();

        console.log("MongoDB connected successfully");

        app.listen(env.PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${env.PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
