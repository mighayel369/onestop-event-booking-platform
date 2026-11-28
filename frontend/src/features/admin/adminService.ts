
import { api } from "../../services/api.js";

export const adminService = {
    async getDashboard() {
        const response = await api.get("/admin/dashboard");
        return response.data;
    },

    async getServices(params = {}) {
        const response = await api.get("/services", { params });
        return response.data;
    },

    async createService(data: unknown) {
        const response = await api.post("/services", data);
        return response.data;
    },

    async updateService(id: string, data: unknown) {
        const response = await api.patch(`/services/${id}`, data);
        return response.data;
    },

    async deleteService(id: string) {
        const response = await api.delete(`/services/${id}`);
        return response.data;
    },


    async getBookings(params = {}) {
        const response = await api.get("/admin/bookings", { params });
        return response.data;
    },

    async getBookingById(id: string) {
        const response = await api.get(`/admin/bookings/${id}`);
        return response.data;
    },

    async updateBookingStatus(
        id: string,
        status: "confirmed" | "rejected"
    ) {
        const response = await api.patch(
            `/bookings/${id}/status`,
            { status }
        );
        return response.data;
    }
};
