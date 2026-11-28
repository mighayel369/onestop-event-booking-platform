import { api } from "../../services/api.js";

import type { LoginResponse, User } from "../../types/auth.types.js";

interface RegisterData {
    name: string;
    email: string;
    password: string;
    phone?: string;
}

export const authService = {
    async register(data: RegisterData) {
        const response = await api.post("/auth/register", data);

        return response.data;
    },

    async login(email: string, password: string) {
        const response = await api.post<{ data: LoginResponse }>(
            "/auth/login",
            { email, password }
        );

        return response.data.data;
    },

    async getMe() {
        console.log('calling')
        const response = await api.get<{ data: User }>("/auth/me");
        console.log("GET ME RESPONSE:", response.data);
        return response.data.data;
    },
};