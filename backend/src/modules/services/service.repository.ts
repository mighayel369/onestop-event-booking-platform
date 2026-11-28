import { ServiceModel } from "./service.model.js";

import type {
    CreateServiceInput,
    GetServicesInput,
    UpdateServiceInput,
} from "./service.validation.js";

import type {
    IBookableServiceRepository,
    IServiceRepository,
    ServiceDocument,
    ServiceListResult,
} from "./interfaces/service.repository.interface.js";

export class ServiceRepository implements IServiceRepository,IBookableServiceRepository {
    async create(
        data: CreateServiceInput
    ): Promise<ServiceDocument> {
        return ServiceModel.create(data);
    }

    async findById(
        id: string
    ): Promise<ServiceDocument | null> {
        return ServiceModel.findById(id);
    }

    async findAll(
        filters: GetServicesInput
    ): Promise<ServiceListResult> {
        const {
            search,
            category,
            state,
            city,
            minPrice,
            maxPrice,
            page,
            limit,
            sortBy,
            sortOrder,
        } = filters;

        const query: Record<string, unknown> = {
            isActive: true,
        };

        if (category) {
            query.category = category;
        }

        if (state) {
            query["location.state"] = {
                $regex: state,
                $options: "i",
            };
        }

        if (city) {
            query["location.city"] = {
                $regex: city,
                $options: "i",
            };
        }

        if (minPrice !== undefined || maxPrice !== undefined) {
            const priceFilter: Record<string, number> = {};

            if (minPrice !== undefined) {
                priceFilter.$gte = minPrice;
            }

            if (maxPrice !== undefined) {
                priceFilter.$lte = maxPrice;
            }

            query.pricePerDay = priceFilter;
        }

        if (search) {
            query.$text = {
                $search: search,
            };
        }

        const sortDirection = sortOrder === "asc" ? 1 : -1;

        const sort: Record<string, 1 | -1> = {
            [sortBy]: sortDirection,
        };

        const skip = (page - 1) * limit;

        const [services, total] = await Promise.all([
            ServiceModel.find(query)
                .sort(sort)
                .skip(skip)
                .limit(limit),

            ServiceModel.countDocuments(query),
        ]);

        return {
            services,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

    async update(
        id: string,
        data: UpdateServiceInput
    ): Promise<ServiceDocument | null> {
        return ServiceModel.findOneAndUpdate(
            {
                _id: id,
                isActive: true,
            },
            {
                $set: data,
            },
            {
                new: true,
                runValidators: true,
            }
        );
    }

    async delete(
        id: string
    ): Promise<ServiceDocument | null> {
        return ServiceModel.findOneAndUpdate(
            {
                _id: id,
                isActive: true,
            },
            {
                $set: {
                    isActive: false,
                },
            },
            {
                new: true,
            }
        );
    }
}