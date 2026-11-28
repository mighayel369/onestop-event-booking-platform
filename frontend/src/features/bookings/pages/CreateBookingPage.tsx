import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { serviceService } from "../../services/serviceService.js";
import { bookingService } from "../bookingService.js";

import { calculateBookingPrice } from "../../../utils/calculateBookingPrice.js";
import BookingSummary from "../components/BookingSummary.js";
import Button from "../../../components/ui/Button.js";
import Loading from "../../../components/common/Loading.js";

import type { Service } from "../../../types/service.types.js";

const CreateBookingPage = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();

    const [service, setService] = useState<Service | null>(null);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadService = async () => {
            if (!serviceId) return;

            try {
                const result = await serviceService.getServiceById(serviceId);
                setService(result);
            } catch {
                setError("Unable to load service.");
            } finally {
                setLoading(false);
            }
        };

        void loadService();
    }, [serviceId]);

    if (loading) return <Loading />;

    if (!service) return <p className="p-8">{error || "Service not found."}</p>;

    const { numberOfDays, totalPrice } = calculateBookingPrice(
        service.pricePerDay,
        startDate,
        endDate
    );

    const handleBooking = async () => {
        if (!serviceId || !numberOfDays) return;

        setSubmitting(true);
        setError("");

        try {
            const result = await bookingService.createBooking({
                serviceId,
                startDate,
                endDate,
            });

            navigate(
                `/bookings/${result.data._id}/confirmation`
            );
        } catch {
            setError("Booking failed. The selected dates may be unavailable.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-10">
            <h1 className="text-3xl font-bold mb-8">Book your service</h1>

            <div className="grid md:grid-cols-2 gap-8">
                <section className="space-y-5">
                    <h2 className="text-xl font-semibold">{service.title}</h2>

                    <div>
                        <label className="block mb-2">Start date</label>
                        <input
                            type="date"
                            className="w-full border rounded-lg p-3"
                            value={startDate}
                            min={new Date().toISOString().slice(0, 10)}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block mb-2">End date</label>
                        <input
                            type="date"
                            className="w-full border rounded-lg p-3"
                            value={endDate}
                            min={startDate || new Date().toISOString().slice(0, 10)}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>

                    {error && <p className="text-red-600">{error}</p>}

                    <Button
                        block
                        disabled={!numberOfDays || submitting}
                        onClick={handleBooking}
                    >
                        {submitting ? "Confirming..." : "Confirm booking"}
                    </Button>
                </section>

                <BookingSummary
                    pricePerDay={service.pricePerDay}
                    numberOfDays={numberOfDays}
                    totalPrice={totalPrice}
                />
            </div>
        </div>
    );
};

export default CreateBookingPage;