import type {
    CreateBookingInput,
    GetMyBookingsInput,
} from "../booking.validation.js";

import type {
    MyBookingsResult,
    BookingDocument,
} from "./booking.repository.interface.js";

import type { BookingStatus } from "../booking.model.js";

export interface IBookingService {
    createBooking(
        userId: string,
        data: CreateBookingInput
    ): Promise<BookingDocument>;

    getMyBookings(
        userId: string,
        filters: GetMyBookingsInput
    ): Promise<MyBookingsResult>;

    getBookingById(
        bookingId: string,
        userId: string
    ): Promise<BookingDocument>;

    cancelBooking(
        bookingId: string,
        userId: string
    ): Promise<BookingDocument>;
}

export interface IAdminBookingService {
    updateBookingStatus(
        bookingId: string,
        status: Extract<BookingStatus, "confirmed" | "rejected">
    ): Promise<BookingDocument>;
}