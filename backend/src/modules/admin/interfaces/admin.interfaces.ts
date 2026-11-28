import type { AdminBookingsInput } from "../admin.validation.js";

export interface AdminBookingsResult {
    bookings: unknown[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface IAdminDashboardRepository {
    getDashboardStats(): Promise<unknown>;
}

export interface IAdminBookingRepository {
    getAllBookings(
        filters: AdminBookingsInput
    ): Promise<AdminBookingsResult>;

    getBookingById(id: string): Promise<unknown | null>;
}

export interface IAdminService {
    getDashboard(): Promise<unknown>;

    getAllBookings(
        filters: AdminBookingsInput
    ): Promise<AdminBookingsResult>;

    getBookingById(id: string): Promise<unknown>;
}