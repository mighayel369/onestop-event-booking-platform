import { Schema, model } from "mongoose";

export const SERVICE_CATEGORIES = [
    "venue",
    "hotel",
    "caterer",
    "photographer",
    "dj",
] as const;

export type ServiceCategory =
    (typeof SERVICE_CATEGORIES)[number];

export interface IService {
    title: string;
    category: ServiceCategory;
    description: string;
    pricePerDay: number;

    location: {
        state: string;
        city: string;
        address: string;
    };

    contactName: string;
    contactEmail: string;
    contactPhone: string;

    image?: string;
    isActive: boolean;
}

const serviceSchema = new Schema<IService>(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        category: {
            type: String,
            enum: SERVICE_CATEGORIES,
            required: true,
        },

        description: {
            type: String,
            required: true,
            trim: true,
        },

        pricePerDay: {
            type: Number,
            required: true,
            min: 0,
        },

        location: {
            state: {
                type: String,
                required: true,
                trim: true,
            },
            city: {
                type: String,
                required: true,
                trim: true,
            },
            address: {
                type: String,
                required: true,
                trim: true,
            },
        },

        contactName: {
            type: String,
            required: true,
            trim: true,
        },

        contactEmail: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },

        contactPhone: {
            type: String,
            required: true,
            trim: true,
        },

        image: {
            type: String,
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

serviceSchema.index({
    title: "text",
    description: "text",
});

serviceSchema.index({
    category: 1,
    "location.state": 1,
    "location.city": 1,
    pricePerDay: 1,
});

export const ServiceModel = model<IService>(
    "Service",
    serviceSchema
);