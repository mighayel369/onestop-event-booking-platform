
import type { Request, Response } from "express";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import { updateBookingStatusSchema } from "./booking.validation.js";
import type { IAdminBookingService } from "./interfaces/booking.service.interface.js";


export class AdminBookingController {

    constructor(
        private readonly adminBookingService: IAdminBookingService
    ) { }

    updateStatus = async (
        req: Request,
        res: Response
    ): Promise<void> => {

        const id = getRouteId(req);

        const { status } = updateBookingStatusSchema.parse(req.body);

        const booking =
            await this.adminBookingService.updateBookingStatus(
                id,
                status
            );

        const message =
            status === "confirmed"
                ? ERROR_MESSAGES.BOOKING_CONFIRMED_SUCCESS
                : ERROR_MESSAGES.BOOKING_REJECTED_SUCCESS;

        res.status(HttpStatus.OK).json({
            success: true,
            message,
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