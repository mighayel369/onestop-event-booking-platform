import type {
    Request,
    Response,
} from "express";

import type { IAdminService } from "./interfaces/admin.interfaces.js";
import { adminBookingsSchema } from "./admin.validation.js";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

export class AdminController {

    constructor(
        private readonly adminService: IAdminService
    ) { }

    getDashboard = async (
        _req: Request,
        res: Response
    ): Promise<void> => {

        const dashboard = await this.adminService.getDashboard();

        res.status(HttpStatus.OK).json({
            success: true,
            data: dashboard,
        });
    };

    getAllBookings = async (
        req: Request,
        res: Response
    ): Promise<void> => {

        const filters = adminBookingsSchema.parse(req.query);

        const result = await this.adminService.getAllBookings(filters);

        res.status(HttpStatus.OK).json({
            success: true,
            data: result,
        });
    };

    getBookingById = async (
        req: Request,
        res: Response
    ): Promise<void> => {

        const id = req.params.id;

        if (typeof id !== "string") {
            throw new AppError(
                ERROR_MESSAGES.INVALID_BOOKING_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const booking = await this.adminService.getBookingById(id);

        res.status(HttpStatus.OK).json({
            success: true,
            data: booking,
        });
    };
}