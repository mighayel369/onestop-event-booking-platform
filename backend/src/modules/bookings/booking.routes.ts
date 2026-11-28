import { Router } from "express";
import {
    bookingController,
    adminBookingController,
} from "./booking.container.js";

import { authenticate } from "../auth/auth.container.js";
import { authorize } from "../../middlewares/authorize.js";

const router = Router();

router.use(authenticate);

router.post(
    "/",
    authorize("user"),
    bookingController.create
);

router.get(
    "/my",
    authorize("user"),
    bookingController.getMyBookings
);

router.get(
    "/:id",
    authorize("user"),
    bookingController.getOne
);

router.patch(
    "/:id/cancel",
    authorize("user"),
    bookingController.cancel
);

router.patch(
    "/:id/status",
    authorize("admin"),
    adminBookingController.updateStatus
);

export default router;