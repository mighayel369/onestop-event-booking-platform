import { z } from "zod";

const dateSchema = z.string().regex(
    /^\d{4}-\d{2}-\d{2}$/,
    "Date must be in YYYY-MM-DD format").refine((value) => {
        const date = new Date(`${value}T00:00:00.000Z`);

        return (
            !Number.isNaN(date.getTime()) &&
            date.toISOString().slice(0, 10) === value
        );
    }, "Invalid calendar date");

export const createBookingSchema = z.object({
    serviceId: z.string().regex(
        /^[0-9a-fA-F]{24}$/,
        "Invalid service ID"
    ),

    startDate: dateSchema,

    endDate: dateSchema,
}).refine((data) => data.endDate >= data.startDate, {
    message: "End date must be on or after start date",
    path: ["endDate"],
}
);

export const getMyBookingsSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
    status: z.enum(["pending", "confirmed", "rejected", "cancelled",]).optional(),
});

export const updateBookingStatusSchema = z.object({
    status: z.enum(["confirmed", "rejected"]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type GetMyBookingsInput = z.infer<typeof getMyBookingsSchema>;
export type UpdateBookingStatusInput = z.infer<typeof updateBookingStatusSchema>;