
import type { BookingStatus } from "../../types/booking.types.js";

const StatusBadge = ({ status }: { status: BookingStatus }) => {
    const styles: Record<BookingStatus, string> = {
        pending: "bg-yellow-100 text-yellow-700",
        confirmed: "bg-green-100 text-green-700",
        cancelled: "bg-red-100 text-red-700",
        completed: "bg-gray-100 text-gray-700",
        rejected: "bg-orange-100 text-orange-700",
    };

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
