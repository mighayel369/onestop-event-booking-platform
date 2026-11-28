import { BookingModel } from "./booking.model.js";

import type { BookingStatus } from "./booking.model.js";

import type {
    CreateBookingData,
    IBookingRepository,
    MyBookingsResult,
} from "./interfaces/booking.repository.interface.js";

import type { GetMyBookingsInput } from "./booking.validation.js";

export class BookingRepository implements IBookingRepository {

    async findConflictingBooking(
        serviceId: string,
        startDate: Date,
        endDate: Date
    ) {
        return BookingModel.findOne({
            serviceId,
            status: "confirmed",
            startDate: { $lte: endDate },
            endDate: { $gte: startDate },
        });
    }

    async create(data: CreateBookingData) {
        return BookingModel.create(data);
    }

    async findById(id: string) {
        return BookingModel.findById(id);
    }

    async findByIdForUser(id: string, userId: string) {
        return BookingModel.findOne({
            _id: id,
            userId,
        }).populate("serviceId", "title category location");
    }

    async findByUser(
        userId: string,
        filters: GetMyBookingsInput
    ): Promise<MyBookingsResult> {

        const { page, limit, status } = filters;

        const query: Record<string, unknown> = { userId };

        if (status) {
            query.status = status;
        }

        const skip = (page - 1) * limit;

        const [bookings, total] = await Promise.all([
            BookingModel.find(query)
                .populate("serviceId", "title category location")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),

            BookingModel.countDocuments(query),
        ]);

        return {
            bookings,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

    async updateStatus(id: string, status: BookingStatus) {
        return BookingModel.findOneAndUpdate(
            {
                _id: id,
                status: "pending",
            },
            {
                $set: { status },
            },
            {
                new: true,
                runValidators: true,
            }
        );
    }

    async cancelBooking(id: string, userId: string) {
        return BookingModel.findOneAndUpdate(
            {
                _id: id,
                userId,
                status: "pending",
            },
            {
                $set: { status: "cancelled" },
            },
            {
                new: true,
                runValidators: true,
            }
        );
    }
}