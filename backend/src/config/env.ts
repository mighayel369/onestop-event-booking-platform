import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),

    PORT: z.coerce.number().default(5000),

    CLIENT_URL: z.string(),

    MONGO_URI: z.string().min(1),

    JWT_SECRET: z.string().min(32),

    ACCESS_TOKEN_EXPIRES_IN: z.preprocess(
        (value) => value === "" ? undefined : value,
        z.string().default("15m")
    ),

    ADMIN_NAME: z.string().optional(),
    ADMIN_EMAIL: z.string().optional(),
    ADMIN_PASSWORD: z.string().optional(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error(
        "Invalid environment variables:",
        z.treeifyError(parsedEnv.error)
    );

    process.exit(1);
}

export const env = parsedEnv.data;