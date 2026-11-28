
import mongoose from "mongoose";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import type { IAdminBookingService } from "./interfaces/booking.service.interface.js";
import type { IBookingRepository } from "./interfaces/booking.repository.interface.js";
import type { BookingStatus } from "./booking.model.js";

export class AdminBookingService implements IAdminBookingService {

    constructor(
        private readonly bookingRepository: IBookingRepository
    ) { }

    async updateBookingStatus(
        bookingId: string,
        status: Extract<BookingStatus, "confirmed" | "rejected">
    ) {

        if (!mongoose.isValidObjectId(bookingId)) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_BOOKING_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const booking = await this.bookingRepository.findById(bookingId);

        if (!booking || booking.status !== "pending") {
            throw new AppError(
                ERROR_MESSAGES.BOOKING_NOT_FOUND_OR_ALREADY_PROCESSED,
                HttpStatus.NOT_FOUND
            );
        }

        if (status === "confirmed") {

            const conflict =
                await this.bookingRepository.findConflictingBooking(
                    booking.serviceId.toString(),
                    booking.startDate,
                    booking.endDate
                );

            if (conflict) {
                throw new AppError(
                    ERROR_MESSAGES.BOOKING_DATE_CONFLICT,
                    HttpStatus.CONFLICT
                );
            }
        }

        const updatedBooking =
            await this.bookingRepository.updateStatus(
                bookingId,
                status
            );

        if (!updatedBooking) {
            throw new AppError(
                ERROR_MESSAGES.BOOKING_UPDATE_FAILED,
                HttpStatus.CONFLICT
            );
        }

        return updatedBooking;
    }
}
