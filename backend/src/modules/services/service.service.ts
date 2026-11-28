
import mongoose from "mongoose";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import type {
    CreateServiceInput,
    GetServicesInput,
    UpdateServiceInput,
} from "./service.validation.js";

import type { IServiceService } from "./interfaces/service.service.interface.js";

import type {
    IServiceRepository,
    ServiceDocument,
    ServiceListResult,
} from "./interfaces/service.repository.interface.js";

export class ServiceService implements IServiceService {

    constructor(
        private readonly serviceRepository: IServiceRepository
    ) { }

    async createService(
        data: CreateServiceInput
    ): Promise<ServiceDocument> {

        return this.serviceRepository.create(data);
    }

    async getServices(
        filters: GetServicesInput
    ): Promise<ServiceListResult> {

        if (
            filters.minPrice !== undefined &&
            filters.maxPrice !== undefined &&
            filters.minPrice > filters.maxPrice
        ) {
            throw new AppError(
                ERROR_MESSAGES.MIN_PRICE_EXCEEDS_MAX_PRICE,
                HttpStatus.BAD_REQUEST
            );
        }

        return this.serviceRepository.findAll(filters);
    }

    async getServiceById(
        id: string
    ): Promise<ServiceDocument> {

        if (!mongoose.isValidObjectId(id)) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_SERVICE_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const service = await this.serviceRepository.findById(id);

        if (!service || !service.isActive) {
            throw new AppError(
                ERROR_MESSAGES.SERVICE_NOT_FOUND,
                HttpStatus.NOT_FOUND
            );
        }

        return service;
    }

    async updateService(
        id: string,
        data: UpdateServiceInput
    ): Promise<ServiceDocument> {

        if (!mongoose.isValidObjectId(id)) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_SERVICE_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const service = await this.serviceRepository.update(id, data);

        if (!service) {
            throw new AppError(
                ERROR_MESSAGES.SERVICE_NOT_FOUND,
                HttpStatus.NOT_FOUND
            );
        }

        return service;
    }

    async deleteService(
        id: string
    ): Promise<ServiceDocument> {

        if (!mongoose.isValidObjectId(id)) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_SERVICE_ID,
                HttpStatus.BAD_REQUEST
            );
        }

        const service = await this.serviceRepository.delete(id);

        if (!service) {
            throw new AppError(
                ERROR_MESSAGES.SERVICE_NOT_FOUND,
                HttpStatus.NOT_FOUND
            );
        }

        return service;
    }
}
