import type { HydratedDocument } from "mongoose";
import type { IBooking, BookingStatus } from "../booking.model.js";
import type {
    CreateBookingInput,
    GetMyBookingsInput,
} from "../booking.validation.js";

export type BookingDocument = HydratedDocument<IBooking>;

export interface CreateBookingData {
    userId: string;
    serviceId: string;
    serviceTitle: string;
    pricePerDay: number;
    startDate: Date;
    endDate: Date;
    numberOfDays: number;
    totalPrice: number;
}

export interface MyBookingsResult {
    bookings: BookingDocument[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface IBookingRepository {
    findConflictingBooking(
        serviceId: string,
        startDate: Date,
        endDate: Date
    ): Promise<BookingDocument | null>;

    create(data: CreateBookingData): Promise<BookingDocument>;

    findById(id: string): Promise<BookingDocument | null>;

    findByIdForUser(
        id: string,
        userId: string
    ): Promise<BookingDocument | null>;

    findByUser(
        userId: string,
        filters: GetMyBookingsInput
    ): Promise<MyBookingsResult>;

    updateStatus(
        id: string,
        status: BookingStatus
    ): Promise<BookingDocument | null>;

    cancelBooking(
        id: string,
        userId: string
    ): Promise<BookingDocument | null>;
}