export type ServiceCategory =
    | "venue"
    | "hotel"
    | "caterer"
    | "photographer"
    | "dj";

export interface Service {
    _id: string;
    title: string;
    category: ServiceCategory;
    description: string;
    pricePerDay: number;
    location: {
        state: string;
        city: string;
        address: string;
    };
    contactName: string;
    contactEmail: string;
    contactPhone: string;
    availabilityDates: {
        startDate: string;
        endDate: string;
    }[];
}