import { UserModel } from "../users/user.model.js";
import { ServiceModel } from "../services/service.model.js";
import { BookingModel } from "../bookings/booking.model.js";
import { Types } from "mongoose";
import type { PipelineStage } from "mongoose";
import type { AdminBookingsInput } from "./admin.validation.js";

import type {
    IAdminDashboardRepository,
    IAdminBookingRepository,
    AdminBookingsResult,
} from "./interfaces/admin.interfaces.js";

export class AdminRepository
    implements IAdminDashboardRepository, IAdminBookingRepository {

    async getDashboardStats() {
        const [
            totalUsers,
            totalServices,
            totalBookings,
            pendingBookings,
            confirmedBookings,
            rejectedBookings,
            cancelledBookings,
            revenueResult,
            recentBookings,
        ] = await Promise.all([
            UserModel.countDocuments({ role: "user" }),

            ServiceModel.countDocuments({ isActive: true }),

            BookingModel.countDocuments(),

            BookingModel.countDocuments({ status: "pending" }),

            BookingModel.countDocuments({ status: "confirmed" }),

            BookingModel.countDocuments({ status: "rejected" }),

            BookingModel.countDocuments({ status: "cancelled" }),

            BookingModel.aggregate([
                {
                    $match: {
                        status: "confirmed",
                    },
                },
                {
                    $group: {
                        _id: null,
                        totalRevenue: {
                            $sum: "$totalPrice",
                        },
                    },
                },
            ]),

            BookingModel.find()
                .populate("userId", "name email")
                .populate("serviceId", "title category")
                .sort({ createdAt: -1 })
                .limit(5)
                .lean(),
        ]);

        return {
            totalUsers,
            totalServices,
            totalBookings,

            bookingCounts: {
                pending: pendingBookings,
                confirmed: confirmedBookings,
                rejected: rejectedBookings,
                cancelled: cancelledBookings,
            },

            totalRevenue: revenueResult[0]?.totalRevenue ?? 0,

            recentBookings,
        };
    }

    async getAllBookings(
        filters: AdminBookingsInput
    ): Promise<AdminBookingsResult> {

        const {
            page,
            limit,
            status,
            search,
            sortBy,
            sortOrder,
        } = filters;

        const skip = (page - 1) * limit;

        const pipeline: PipelineStage[] = [
            {
                $lookup: {
                    from: UserModel.collection.name,
                    localField: "userId",
                    foreignField: "_id",
                    as: "userDetails",
                },
            },
            {
                $unwind: {
                    path: "$userDetails",
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $lookup: {
                    from: ServiceModel.collection.name,
                    localField: "serviceId",
                    foreignField: "_id",
                    as: "serviceDetails",
                },
            },
            {
                $unwind: {
                    path: "$serviceDetails",
                    preserveNullAndEmptyArrays: true,
                },
            },
        ];

        if (status) {
            pipeline.push({
                $match: { status },
            });
        }

        if (search) {
            const escapedSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const searchRegex = new RegExp(escapedSearch, "i");

            const conditions: Record<string, unknown>[] = [
                { serviceTitle: searchRegex },
                { "serviceDetails.title": searchRegex },
                { "userDetails.name": searchRegex },
                { "userDetails.email": searchRegex },
            ];

            if (Types.ObjectId.isValid(search)) {
                conditions.push({
                    _id: new Types.ObjectId(search),
                });
            }

            pipeline.push({
                $match: {
                    $or: conditions,
                },
            });
        }

        pipeline.push(
            {
                $set: {
                    userId: "$userDetails",
                    serviceId: "$serviceDetails",
                },
            },
            {
                $project: {
                    userDetails: 0,
                    serviceDetails: 0,
                },
            },
            {
                $facet: {
                    bookings: [
                        {
                            $sort: {
                                [sortBy]: sortOrder === "asc" ? 1 : -1,
                            },
                        },
                        { $skip: skip },
                        { $limit: limit },
                    ],
                    metadata: [
                        { $count: "total" },
                    ],
                },
            }
        );

        const [result] = await BookingModel.aggregate(pipeline);

        const bookings = result?.bookings ?? [];
        const total = result?.metadata[0]?.total ?? 0;

        return {
            bookings,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

    async getBookingById(id: string) {
        return BookingModel.findById(id)
            .populate("userId", "name email phone")
            .populate(
                "serviceId",
                "title category location contactName contactEmail contactPhone"
            );
    }
}