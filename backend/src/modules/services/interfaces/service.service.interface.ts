import type {
    CreateServiceInput,
    GetServicesInput,
    UpdateServiceInput,
} from "../service.validation.js";

import type {
    ServiceDocument,
    ServiceListResult,
} from "./service.repository.interface.js";

export interface IServiceService {
    createService(data: CreateServiceInput): Promise<ServiceDocument>;

    getServices(filters: GetServicesInput): Promise<ServiceListResult>;

    getServiceById(id: string): Promise<ServiceDocument>;

    updateService(
        id: string,
        data: UpdateServiceInput
    ): Promise<ServiceDocument>;

    deleteService(id: string): Promise<ServiceDocument>;
}