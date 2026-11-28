import { api } from "../../services/api.js";
import type { Service } from "../../types/service.types.js";

export interface ServiceFilters {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    state?: string;
    city?: string;
    page?: number;
    limit?: number;
    sortBy?: "pricePerDay" | "createdAt" | "title";
    sortOrder?: "asc" | "desc";
}

export const serviceService = {

    async getServices(filters: ServiceFilters = {}) {
        const params = Object.fromEntries(
            Object.entries(filters).filter(
                ([, value]) => value !== undefined && value !== ""
            )
        );

        const response = await api.get("/services", {
            params,
        });

        return response.data;
    },


    async getServiceById(id: string) {
        const response = await api.get<{ data: Service }>(
            `/services/${id}`
        );

        return response.data.data;
    },
};