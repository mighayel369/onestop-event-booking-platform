import { z } from "zod";
import { SERVICE_CATEGORIES } from "./service.model.js";

export const createServiceSchema = z.object({
    title: z.string().trim().min(3).max(100),

    category: z.enum(SERVICE_CATEGORIES),

    description: z.string().trim().min(10).max(2000),

    pricePerDay: z.coerce.number().positive(),

    location: z.object({
        state: z.string().trim().min(2),
        city: z.string().trim().min(2),
        address: z.string().trim().min(5),
    }),

    contactName: z.string().trim().min(2),

    contactEmail: z.string().email().toLowerCase(),

    contactPhone: z.string().trim().min(10),
});

export const updateServiceSchema = createServiceSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        "At least one field must be provided"
    );

export const getServicesSchema = z.object({
    search: z.string().trim().optional(),

    category: z.enum(SERVICE_CATEGORIES).optional(),

    state: z.string().trim().optional(),

    city: z.string().trim().optional(),

    minPrice: z.coerce.number().min(0).optional(),

    maxPrice: z.coerce.number().min(0).optional(),

    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(50).default(10),

    sortBy: z
        .enum(["pricePerDay", "createdAt", "title"])
        .default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type CreateServiceInput =
    z.infer<typeof createServiceSchema>;

export type UpdateServiceInput =
    z.infer<typeof updateServiceSchema>;

export type GetServicesInput =
    z.infer<typeof getServicesSchema>;