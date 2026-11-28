export interface BookableService {
    _id: {
        toString(): string;
    };
    title: string;
    pricePerDay: number;
    isActive: boolean;
}

export interface IBookableServiceRepository {
    findById(id: string): Promise<BookableService | null>;
}