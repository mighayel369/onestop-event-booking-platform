import { BookingRepository } from "./booking.repository.js";
import { ServiceRepository } from "../services/service.repository.js";
import { BookingService } from "./booking.service.js";
import { AdminBookingService } from "./admin-booking.service.js";

import { BookingController } from "./booking.controller.js";
import { AdminBookingController } from "./admin-booking.controller.js";

const bookingRepository = new BookingRepository();

const serviceRepository = new ServiceRepository();


const bookingService = new BookingService(
    bookingRepository,
    serviceRepository
);

const adminBookingService = new AdminBookingService(
    bookingRepository
);


export const bookingController = new BookingController(
    bookingService
);

export const adminBookingController = new AdminBookingController(
    adminBookingService
);