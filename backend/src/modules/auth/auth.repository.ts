import { UserModel } from "../users/user.model.js";

import type { RegisterInput } from "./auth.validation.js";

import type {
    AuthUserRecord,
    AuthUserWithPassword,
    IAuthRepository,
} from "./interfaces/auth.repository.interface.js";

export class AuthRepository implements IAuthRepository {

    async findById(id: string): Promise<AuthUserRecord | null> {
        const user = await UserModel.findById(id).select(
            "_id name email role isBlocked"
        );

        if (!user) {
            return null;
        }

        return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
            isBlocked: user.isBlocked,
        };
    }

    async findByEmail(email: string): Promise<AuthUserRecord | null> {
        const user = await UserModel.findOne({ email });

        if (!user) {
            return null;
        }

        return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            ...(user.phone !== undefined && { phone: user.phone }),
            role: user.role,
            isBlocked: user.isBlocked,
        };
    }

    async findByEmailWithPassword(
        email: string
    ): Promise<AuthUserWithPassword | null> {

        const user = await UserModel.findOne({ email }).select("+password");

        if (!user) {
            return null;
        }

        return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            ...(user.phone !== undefined && { phone: user.phone }),
            role: user.role,
            isBlocked: user.isBlocked,
            password: user.password,
        };
    }

    async createUser(data: RegisterInput): Promise<AuthUserRecord> {

        const user = await UserModel.create({
            name: data.name,
            email: data.email,
            password: data.password,
            ...(data.phone !== undefined && {
                phone: data.phone,
            }),
        });

        return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            ...(user.phone !== undefined && { phone: user.phone }),
            role: user.role,
            isBlocked: user.isBlocked,
        };
    }
}