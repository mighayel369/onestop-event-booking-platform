
import type { ServiceFilters as Filters } from "../serviceService.js";

interface Props {
    filters: Filters;
    onChange: (filters: Filters) => void;
}

const ServiceFilters = ({ filters, onChange }: Props) => {
    const updateText = (
        key: "category" | "state" | "city",
        value: string
    ) => {
        onChange({
            ...filters,
            [key]: value || undefined,
            page: 1,
        });
    };

    const updatePrice = (
        key: "minPrice" | "maxPrice",
        value: string
    ) => {
        const nextFilters = { ...filters, page: 1 };

        if (value === "") {
            delete nextFilters[key];
        } else {
            nextFilters[key] = Number(value);
        }

        onChange(nextFilters);
    };

    const clearFilters = () => {
        onChange({
            page: 1,
            limit: filters.limit ?? 9,
        });
    };

    return (
        <aside className="bg-white border rounded-xl p-5 space-y-4">
            <h2 className="font-semibold text-lg">Filter services</h2>

            <div>
                <label className="block text-sm mb-1">Category</label>
                <select
                    className="w-full border rounded-lg p-2"
                    value={filters.category ?? ""}
                    onChange={(e) => updateText("category", e.target.value)}
                >
                    <option value="">All categories</option>
                    <option value="venue">Venues</option>
                    <option value="hotel">Hotels</option>
                    <option value="caterer">Caterers</option>
                    <option value="photographer">Photographers</option>
                    <option value="dj">DJs</option>
                </select>
            </div>

            <div>
                <label className="block text-sm mb-1">Minimum price</label>
                <input
                    type="number"
                    min="0"
                    className="w-full border rounded-lg p-2"
                    value={filters.minPrice ?? ""}
                    onChange={(e) => updatePrice("minPrice", e.target.value)}
                    placeholder="Minimum price"
                />
            </div>

            <div>
                <label className="block text-sm mb-1">Maximum price</label>
                <input
                    type="number"
                    min="0"
                    className="w-full border rounded-lg p-2"
                    value={filters.maxPrice ?? ""}
                    onChange={(e) => updatePrice("maxPrice", e.target.value)}
                    placeholder="Maximum price"
                />
            </div>

            <div>
                <label className="block text-sm mb-1">State</label>
                <input
                    className="w-full border rounded-lg p-2"
                    value={filters.state ?? ""}
                    onChange={(e) => updateText("state", e.target.value)}
                    placeholder="Enter state"
                />
            </div>

            <div>
                <label className="block text-sm mb-1">City</label>
                <input
                    className="w-full border rounded-lg p-2"
                    value={filters.city ?? ""}
                    onChange={(e) => updateText("city", e.target.value)}
                    placeholder="Enter city"
                />
            </div>

            <button
                type="button"
                className="text-indigo-600 text-sm"
                onClick={clearFilters}
            >
                Clear filters
            </button>
        </aside>
    );
};

export default ServiceFilters;
