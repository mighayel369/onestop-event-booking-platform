import type {
    CreateServiceInput,
    GetServicesInput,
    UpdateServiceInput,
} from "../service.validation.js";
import type {
    IService,
} from "../service.model.js";
import type {
    HydratedDocument,
} from "mongoose";
export type ServiceDocument = HydratedDocument<IService>;

export interface BookableService {
    _id: {
        toString(): string;
    };
    title: string;
    pricePerDay: number;
    isActive: boolean;
}


export interface IBookableServiceRepository {
    findById(id: string): Promise<BookableService | null>;
}

export interface ServiceListResult {
    services: ServiceDocument[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}


export interface IServiceRepository {
    create(data: CreateServiceInput): Promise<ServiceDocument>;

    findById(id: string): Promise<ServiceDocument | null>;

    findAll(filters: GetServicesInput): Promise<ServiceListResult>;

    update(
        id: string,
        data: UpdateServiceInput
    ): Promise<ServiceDocument | null>;

    delete(id: string): Promise<ServiceDocument | null>;
}