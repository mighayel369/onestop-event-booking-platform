import type { Service } from "./service.types";
export type BookingStatus =
    | "confirmed"
    | "cancelled"
    | "completed"
    | "pending"
    | "rejected";
    
export interface Booking {
    _id: string;
    serviceId: Service
    userId: {
        _id: string;
        name: string;
        email: string;
        phone?: string;
    }
    serviceTitle: string;
    startDate: string;
    endDate: string;
    numberOfDays: number;
    pricePerDay: number;
    totalPrice: number;
    status: BookingStatus;
}