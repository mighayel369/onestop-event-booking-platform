export const calculateBookingPrice = (pricePerDay: number, startDate: string, endDate: string) => {
    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);

    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || end < start) {
        return {
            numberOfDays: 0,
            totalPrice: 0,
        };
    }

    const difference =
        Math.round((end.getTime() - start.getTime()) / 86400000);

    const numberOfDays = difference + 1;

    return {
        numberOfDays,
        totalPrice: numberOfDays * pricePerDay,
    };
};