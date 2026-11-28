import { Schema, model, Types } from "mongoose";

export const BOOKING_STATUSES = [
    "pending",
    "confirmed",
    "rejected",
    "cancelled",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export interface IBooking {
    userId: Types.ObjectId;
    serviceId: Types.ObjectId;

    serviceTitle: string;
    pricePerDay: number;

    startDate: Date;
    endDate: Date;

    numberOfDays: number;
    totalPrice: number;

    status: BookingStatus;
}

const bookingSchema = new Schema<IBooking>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        serviceId: {
            type: Schema.Types.ObjectId,
            ref: "Service",
            required: true,
        },

        serviceTitle: {
            type: String,
            required: true,
        },

        pricePerDay: {
            type: Number,
            required: true,
            min: 0,
        },

        startDate: {
            type: Date,
            required: true,
        },

        endDate: {
            type: Date,
            required: true,
        },

        numberOfDays: {
            type: Number,
            required: true,
            min: 1,
        },

        totalPrice: {
            type: Number,
            required: true,
            min: 0,
        },

        status: {
            type: String,
            enum: BOOKING_STATUSES,
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

bookingSchema.index({
    userId: 1,
    createdAt: -1,
});

bookingSchema.index({
    serviceId: 1,
    status: 1,
    startDate: 1,
    endDate: 1,
});

export const BookingModel = model<IBooking>(
    "Booking",
    bookingSchema
);