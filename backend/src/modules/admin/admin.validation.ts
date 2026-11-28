import { z } from 'zod'
export const adminBookingsSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),

    search: z.string().trim().optional(),

    status: z.enum([
        "pending",
        "confirmed",
        "rejected",
        "cancelled",
        "completed",
    ]).optional(),

    sortBy: z.enum(["createdAt", "startDate", "totalPrice"])
        .default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type AdminBookingsInput = z.infer<typeof adminBookingsSchema>;