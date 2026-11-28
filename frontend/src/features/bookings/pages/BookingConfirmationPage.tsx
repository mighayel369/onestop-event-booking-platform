import { Link, useParams } from "react-router-dom";

const BookingConfirmationPage = () => {
    const { bookingId } = useParams();

    return (
        <div className="max-w-xl mx-auto text-center py-20 px-6">
            <div className="text-5xl text-green-600">✓</div>

            <h1 className="text-3xl font-bold mt-5">
                Booking submitted!
            </h1>

            <p className="text-gray-500 mt-3">
                Your booking has been recorded. Check your booking details for its current status.
            </p>

            <p className="mt-4 text-sm">
                Booking reference: {bookingId}
            </p>

            <Link
                to="/my-bookings"
                className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg mt-8"
            >
                View my bookings
            </Link>
        </div>
    );
};

export default BookingConfirmationPage;