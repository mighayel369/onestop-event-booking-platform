import mongoose from "mongoose";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import type {
    IAdminDashboardRepository,
    IAdminBookingRepository,
    IAdminService,
    AdminBookingsResult,
} from "./interfaces/admin.interfaces.js";

import type { AdminBookingsInput } from "./admin.validation.js";

export class AdminService implements IAdminService {

    constructor(
        private readonly dashboardRepository: IAdminDashboardRepository,
        private readonly bookingRepository: IAdminBookingRepository
    ) { }

    async getDashboard() {
        return this.dashboardRepository.getDashboardStats();
    }

    async getAllBookings(
        filters: AdminBookingsInput
    ): Promise<AdminBookingsResult> {

        return this.bookingRepository.getAllBookings(filters);
    }

    async getBookingById(id: string) {

        if (!mongoose.isValidObjectId(id)) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_BOOKING_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const booking = await this.bookingRepository.getBookingById(id);

        if (!booking) {
            throw new AppError(
                ERROR_MESSAGES.BOOKING_NOT_FOUND,
                HttpStatus.NOT_FOUND
            );
        }

        return booking;
    }
}