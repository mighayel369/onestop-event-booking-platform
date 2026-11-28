import { Schema, model } from "mongoose";

export type UserRole = "user" | "admin";

export interface IUser {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role: UserRole;
    isBlocked: boolean;
}

const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            select: false,
        },

        phone: {
            type: String,
            trim: true,
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },

        isBlocked: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

export const UserModel = model<IUser>("User", userSchema);