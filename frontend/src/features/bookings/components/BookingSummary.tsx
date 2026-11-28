interface BookingSummaryProps {
    pricePerDay: number;
    numberOfDays: number;
    totalPrice: number;
}

const BookingSummary = ({
    pricePerDay,
    numberOfDays,
    totalPrice,
}: BookingSummaryProps) => {
    return (
        <div className="border rounded-xl p-5 space-y-4">
            <h2 className="font-semibold text-lg">Booking summary</h2>

            <div className="flex justify-between">
                <span>Price per day</span>
                <span>₹{pricePerDay.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between">
                <span>Number of days</span>
                <span>{numberOfDays}</span>
            </div>

            <div className="border-t pt-4 flex justify-between font-bold">
                <span>Total price</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
        </div>
    );
};

export default BookingSummary;