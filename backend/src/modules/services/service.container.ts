import { ServiceRepository } from "./service.repository.js";
import { ServiceService } from "./service.service.js";
import { ServiceController } from "./service.controller.js";

const serviceRepository = new ServiceRepository();

const serviceService = new ServiceService(
    serviceRepository
);

export const serviceController = new ServiceController(
    serviceService
);