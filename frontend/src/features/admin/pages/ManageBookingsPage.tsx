import { useEffect, useState } from "react";

import PageHeader from "../../../components/common/PageHeader.js";
import Loading from "../../../components/common/Loading.js";
import Pagination from "../../../components/common/Pagination.js";

import { adminService } from "../adminService.js";

import type { Booking } from "../../../types/booking.types.js";

const ManageBookingsPage = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);

    const [search, setSearch] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    const [loading, setLoading] = useState(true);

    const [selectedBooking, setSelectedBooking] =
        useState<Booking | null>(null);

    const [detailsLoading, setDetailsLoading] = useState(false);

    const loadBookings = async () => {
        try {
            setLoading(true);

            const result = await adminService.getBookings({
                page,
                limit: 10,
                search: appliedSearch || undefined,
            });

            setBookings(result.data.bookings);
            setTotalPages(result.data.totalPages);
            setTotalItems(result.data.total);
        } catch (error) {
            console.error("Failed to load bookings:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void loadBookings();
    }, [page, appliedSearch]);

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setPage(1);
        setAppliedSearch(search.trim());
    };

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
    };

    const handleViewBooking = async (id: string) => {
        try {
            setDetailsLoading(true);

            const result = await adminService.getBookingById(id);

            setSelectedBooking(result.data);
        } catch (error) {
            console.error("Failed to load booking details:", error);
        } finally {
            setDetailsLoading(false);
        }
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    if (loading) return <Loading />;

    return (
        <div>
            <PageHeader
                title="Manage bookings"
                description="View and manage customer bookings."
            />

            {/* Search */}
            <form
                onSubmit={handleSearch}
                className="flex gap-3 my-6"
            >
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by customer, email, service or booking ID..."
                    className="flex-1 border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                >
                    Search
                </button>
            </form>

            {/* Bookings table */}
            <div className="bg-white rounded-xl border overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Service</th>
                            <th className="p-4">Event dates</th>
                            <th className="p-4">Total price</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking._id} className="border-t">
                                <td className="p-4">
                                    <p className="font-medium">
                                        {booking.userId?.name ?? "Unknown"}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {booking.userId?.email ?? ""}
                                    </p>
                                </td>

                                <td className="p-4">
                                    {booking.serviceId?.title ??
                                        booking.serviceTitle}
                                </td>

                                <td className="p-4 whitespace-nowrap">
                                    {formatDate(booking.startDate)}
                                    {" - "}
                                    {formatDate(booking.endDate)}
                                </td>

                                <td className="p-4 whitespace-nowrap">
                                    ₹{booking.totalPrice.toLocaleString("en-IN")}
                                </td>

                                <td className="p-4">
                                    <span className="capitalize">
                                        {booking.status}
                                    </span>
                                </td>

                                <td className="p-4">
                                    <button
                                        onClick={() =>
                                            void handleViewBooking(booking._id)
                                        }
                                        className="text-indigo-600 hover:underline"
                                    >
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {bookings.length === 0 && (
                    <p className="p-6 text-center text-gray-500">
                        No bookings found.
                    </p>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="p-4 border-t">
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            totalItems={totalItems}
                            onPageChange={handlePageChange}
                        />
                    </div>
                )}
            </div>

            {/* Booking details modal */}
            {(detailsLoading || selectedBooking) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        {detailsLoading ? (
                            <Loading />
                        ) : selectedBooking ? (
                            <>
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-semibold">
                                        Booking details
                                    </h2>

                                    <button
                                        onClick={() => setSelectedBooking(null)}
                                        className="text-gray-500 hover:text-black text-xl"
                                    >
                                        &times;
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Booking ID
                                        </p>
                                        <p className="font-medium break-all">
                                            {selectedBooking._id}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Customer
                                        </p>
                                        <p className="font-medium">
                                            {selectedBooking.userId?.name}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {selectedBooking.userId?.email}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {selectedBooking.userId?.phone}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Service
                                        </p>
                                        <p className="font-medium">
                                            {selectedBooking.serviceId?.title ??
                                                selectedBooking.serviceTitle}
                                        </p>
                                        <p className="text-sm text-gray-600 capitalize">
                                            {selectedBooking.serviceId?.category}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Event dates
                                        </p>
                                        <p className="font-medium">
                                            {formatDate(selectedBooking.startDate)}
                                            {" - "}
                                            {formatDate(selectedBooking.endDate)}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {selectedBooking.numberOfDays} days
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Price per day
                                        </p>
                                        <p className="font-medium">
                                            ₹{selectedBooking.pricePerDay.toLocaleString("en-IN")}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Total price
                                        </p>
                                        <p className="font-semibold text-lg">
                                            ₹{selectedBooking.totalPrice.toLocaleString("en-IN")}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Booking status
                                        </p>
                                        <p className="font-medium capitalize">
                                            {selectedBooking.status}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setSelectedBooking(null)}
                                    className="mt-6 w-full bg-gray-100 hover:bg-gray-200 rounded-lg py-2"
                                >
                                    Close
                                </button>
                            </>
                        ) : null}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageBookingsPage;