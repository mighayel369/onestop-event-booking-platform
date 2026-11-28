import { useEffect, useState } from "react";

import PageHeader from "../../../components/common/PageHeader.js";
import Loading from "../../../components/common/Loading.js";
import StatusBadge from "../../../components/common/StatusBadge.js";

import { bookingService } from "../bookingService.js";

import type { Booking } from "../../../types/booking.types.js";

const MyBookingsPage = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadBookings = async () => {
            try {
                const result = await bookingService.getMyBookings();
                console.log(result)
                setBookings(result.data);
            } catch (err: any) {
                console.log(err)
            } finally {
                setLoading(false);
            }
        };

        void loadBookings();
    }, []);

    if (loading) return <Loading />;

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <PageHeader
                title="My bookings"
                description="View your upcoming and previous bookings."
            />

            {bookings.length === 0 ? (
                <p>You haven't made any bookings yet.</p>
            ) : (
                <div className="space-y-4">
                    {bookings.map((booking) => (
                        <div
                            key={booking._id}
                            className="border rounded-xl p-5 flex flex-wrap justify-between gap-4"
                        >
                            <div>
                                <h2 className="font-semibold text-lg">
                                    {booking.serviceId.title}
                                </h2>

                                <p className="text-gray-500 text-sm mt-1">
                                    {booking.startDate.slice(0, 10)} – {booking.endDate.slice(0, 10)}
                                </p>

                                <p className="mt-2">
                                    Total: ₹{booking.totalPrice.toLocaleString("en-IN")}
                                </p>
                            </div>

                            <StatusBadge status={booking.status} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookingsPage;