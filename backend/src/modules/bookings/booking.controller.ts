
import type { Request, Response } from "express";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import {
    createBookingSchema,
    getMyBookingsSchema,
} from "./booking.validation.js";

import type { IBookingService } from "./interfaces/booking.service.interface.js";



export class BookingController {

    constructor(
        private readonly bookingService: IBookingService
    ) { }

    create = async (req: Request, res: Response): Promise<void> => {

        if (!req.user) {
            throw new AppError(
                ERROR_MESSAGES.AUTHENTICATION_REQUIRED,
                HttpStatus.UNAUTHORIZED
            );
        }

        const data = createBookingSchema.parse(req.body);

        const booking = await this.bookingService.createBooking(
            req.user.id,
            data
        );

        res.status(HttpStatus.CREATED).json({
            success: true,
            message: ERROR_MESSAGES.BOOKING_REQUEST_SUBMITTED,
            data: booking,
        });
    };

    getMyBookings = async (
        req: Request,
        res: Response
    ): Promise<void> => {
        if (!req.user) {
            throw new AppError(
                ERROR_MESSAGES.AUTHENTICATION_REQUIRED,
                HttpStatus.UNAUTHORIZED
            );
        }

        const filters = getMyBookingsSchema.parse(req.query);

        const result = await this.bookingService.getMyBookings(
            req.user.id,
            filters
        );
        console.log(result)
        res.status(HttpStatus.OK).json({
            success: true,
            data: result.bookings,
            pagination: {
                total: result.total,
                page: result.page,
                limit: result.limit,
                totalPages: result.totalPages,
            },
        });
    };

    getOne = async (req: Request, res: Response): Promise<void> => {

        if (!req.user) {
            throw new AppError(
                ERROR_MESSAGES.AUTHENTICATION_REQUIRED,
                HttpStatus.UNAUTHORIZED
            );
        }

        const booking = await this.bookingService.getBookingById(
            getRouteId(req),
            req.user.id
        );

        res.status(HttpStatus.OK).json({
            success: true,
            data: booking,
        });
    };

    cancel = async (req: Request, res: Response): Promise<void> => {

        if (!req.user) {
            throw new AppError(
                ERROR_MESSAGES.AUTHENTICATION_REQUIRED,
                HttpStatus.UNAUTHORIZED
            );
        }

        const booking = await this.bookingService.cancelBooking(
            getRouteId(req),
            req.user.id
        );

        res.status(HttpStatus.OK).json({
            success: true,
            message: ERROR_MESSAGES.BOOKING_CANCELLED_SUCCESS,
            data: booking,
        });
    };
}

function getRouteId(req: Request): string {
    const id = req.params.id;

    if (typeof id !== "string") {
        throw new AppError(
            ERROR_MESSAGES.INVALID_BOOKING_ID,
            HttpStatus.BAD_REQUEST
        );
    }

    return id;
}
