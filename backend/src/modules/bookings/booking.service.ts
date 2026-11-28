
import mongoose from "mongoose";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import type { IBookingService } from "./interfaces/booking.service.interface.js";
import type { IBookingRepository } from "./interfaces/booking.repository.interface.js";
import type { IBookableServiceRepository } from "./interfaces/service.repository.interface.js";

import type {
    CreateBookingInput,
    GetMyBookingsInput,
} from "./booking.validation.js";

export class BookingService implements IBookingService {

    constructor(
        private readonly bookingRepository: IBookingRepository,
        private readonly serviceRepository: IBookableServiceRepository
    ) { }

    async createBooking(userId: string, data: CreateBookingInput) {

        if (!mongoose.isValidObjectId(data.serviceId)) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_SERVICE_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const service = await this.serviceRepository.findById(data.serviceId);

        if (!service || !service.isActive) {
            throw new AppError(
                ERROR_MESSAGES.SERVICE_NOT_FOUND,
                HttpStatus.NOT_FOUND
            );
        }

        const startDate = new Date(`${data.startDate}T00:00:00.000Z`);
        const endDate = new Date(`${data.endDate}T00:00:00.000Z`);

        const millisecondsPerDay = 24 * 60 * 60 * 1000;

        const numberOfDays =
            Math.round(
                (endDate.getTime() - startDate.getTime()) /
                millisecondsPerDay
            ) + 1;

        const totalPrice = numberOfDays * service.pricePerDay;

        const conflictingBooking =
            await this.bookingRepository.findConflictingBooking(
                data.serviceId,
                startDate,
                endDate
            );

        if (conflictingBooking) {
            throw new AppError(
                ERROR_MESSAGES.BOOKING_UNAVAILABLE,
                HttpStatus.CONFLICT
            );
        }

        return this.bookingRepository.create({
            userId,
            serviceId: data.serviceId,
            serviceTitle: service.title,
            pricePerDay: service.pricePerDay,
            startDate,
            endDate,
            numberOfDays,
            totalPrice,
        });
    }

    async getMyBookings(
        userId: string,
        filters: GetMyBookingsInput
    ) {
        return this.bookingRepository.findByUser(userId, filters);
    }

    async getBookingById(bookingId: string, userId: string) {

        if (!mongoose.isValidObjectId(bookingId)) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_BOOKING_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const booking = await this.bookingRepository.findByIdForUser(
            bookingId,
            userId
        );

        if (!booking) {
            throw new AppError(
                ERROR_MESSAGES.BOOKING_NOT_FOUND,
                HttpStatus.NOT_FOUND
            );
        }

        return booking;
    }

    async cancelBooking(bookingId: string, userId: string) {

        if (!mongoose.isValidObjectId(bookingId)) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_BOOKING_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const booking = await this.bookingRepository.cancelBooking(
            bookingId,
            userId
        );

        if (!booking) {
            throw new AppError(
                ERROR_MESSAGES.BOOKING_NOT_FOUND_OR_CANNOT_BE_CANCELLED,
                HttpStatus.BAD_REQUEST
            );
        }

        return booking;
    }
}
