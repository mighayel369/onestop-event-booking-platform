
import type { Request, Response } from "express";

import {
    createServiceSchema,
    getServicesSchema,
    updateServiceSchema,
} from "./service.validation.js";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import type { IServiceService } from "./interfaces/service.service.interface.js";

function getRouteId(req: Request): string {
    const id = req.params.id;

    if (typeof id !== "string") {
        throw new AppError(
            ERROR_MESSAGES.INVALID_SERVICE_ID,
            HttpStatus.BAD_REQUEST
        );
    }

    return id;
}

export class ServiceController {

    constructor(
        private readonly serviceService: IServiceService
    ) { }

    create = async (req: Request, res: Response): Promise<void> => {

        const data = createServiceSchema.parse(req.body);

        const service = await this.serviceService.createService(data);

        res.status(HttpStatus.CREATED).json({
            success: true,
            message: ERROR_MESSAGES.SERVICE_CREATED_SUCCESS,
            data: service,
        });
    };

    getAll = async (req: Request, res: Response): Promise<void> => {

        const filters = getServicesSchema.parse(req.query);

        const result = await this.serviceService.getServices(filters);
        console.log(result)
        res.status(HttpStatus.OK).json({
            success: true,
            data: result.services,
            pagination: {
                total: result.total,
                page: result.page,
                limit: result.limit,
                totalPages: result.totalPages,
            },
        });
    };

    getOne = async (req: Request, res: Response): Promise<void> => {

        const id = getRouteId(req);

        const service = await this.serviceService.getServiceById(id);

        res.status(HttpStatus.OK).json({
            success: true,
            data: service,
        });
    };

    update = async (req: Request, res: Response): Promise<void> => {

        const id = getRouteId(req);

        const data = updateServiceSchema.parse(req.body);

        const service = await this.serviceService.updateService(
            id,
            data
        );

        res.status(HttpStatus.OK).json({
            success: true,
            message: ERROR_MESSAGES.SERVICE_UPDATED_SUCCESS,
            data: service,
        });
    };

    delete = async (req: Request, res: Response): Promise<void> => {

        const id = getRouteId(req);

        await this.serviceService.deleteService(id);

        res.status(HttpStatus.OK).json({
            success: true,
            message: ERROR_MESSAGES.SERVICE_DEACTIVATED_SUCCESS,
        });
    };
}
