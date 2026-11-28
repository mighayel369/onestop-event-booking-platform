import { api } from "../../services/api.js";

export interface CreateBookingInput {
    serviceId: string;
    startDate: string;
    endDate: string;
}

export const bookingService = {
    async createBooking(data: CreateBookingInput) {
        const response = await api.post("/bookings", data);
        return response.data;
    },

    async getMyBookings() {
        console.log('calling bookings')
        const response = await api.get("/bookings/my");
        console.log(response)
        return response.data;
    },

    async getBookingById(id: string) {
        const response = await api.get(`/bookings/${id}`);
        return response.data;
    },
};