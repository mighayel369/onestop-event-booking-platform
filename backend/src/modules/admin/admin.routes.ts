import { Router } from "express";
import { adminController } from "./admin.container.js";
import { authenticate } from "../auth/auth.container.js";
import { authorize } from "../../middlewares/authorize.js";

const router = Router();

router.use(authenticate, authorize("admin"));

router.get(
    "/dashboard",
    adminController.getDashboard);

router.get(
    "/bookings",
    adminController.getAllBookings
);

router.get(
    "/bookings/:id",
    adminController.getBookingById
);

export default router;