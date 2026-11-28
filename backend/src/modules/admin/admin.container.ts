import { AdminRepository } from "./admin.repository.js";
import { AdminService } from "./admin.service.js";
import { AdminController } from "./admin.controller.js";


const adminRepository = new AdminRepository();


const adminService = new AdminService(
    adminRepository,
    adminRepository
);


export const adminController = new AdminController(
    adminService
);