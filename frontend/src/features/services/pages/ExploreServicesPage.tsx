
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import PageHeader from "../../../components/common/PageHeader.js";
import Loading from "../../../components/common/Loading.js";
import ServiceCard from "../../../components/services/ServiceCard.js";
import ServiceFilters from "../components/ServiceFilters.js";
import Pagination from "../../../components/common/Pagination.js";

import { serviceService } from "../serviceService.js";
import type { ServiceFilters as Filters } from "../serviceService.js";
import type { Service } from "../../../types/service.types.js";

const ExploreServicesPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const [filters, setFilters] = useState<Filters>({
        category: searchParams.get("category") ?? "",
        page: 1,
        limit: 6,
    });

    const [services, setServices] = useState<Service[]>([]);
    const [totalPages, setTotalPages] = useState(0);
    const [totalItems, setTotalItems] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchServices = async () => {
            setLoading(true);
            setError("");

            try {
                if (
                    filters.minPrice !== undefined &&
                    filters.maxPrice !== undefined &&
                    filters.minPrice > filters.maxPrice
                ) {
                    setError("Minimum price cannot exceed maximum price.");
                    setServices([]);
                    setTotalPages(0);
                    setTotalItems(0);
                    return;
                }
                const result = await serviceService.getServices(filters);

                console.log("Services:", result.data);
                console.log("Pagination:", result.pagination);

                setServices(result.data);
                setTotalPages(result.pagination.totalPages);
                setTotalItems(result.pagination.total);
            } catch (error) {
                console.error("Fetch services error:", error);
                setError("Unable to load services.");
                setServices([]);
                setTotalPages(0);
                setTotalItems(0);
            } finally {
                setLoading(false);
            }
        };

        void fetchServices();
    }, [filters]);

    const handleFilterChange = (nextFilters: Filters) => {
        setFilters(nextFilters);

        if (nextFilters.category) {
            setSearchParams({ category: nextFilters.category });
        } else {
            setSearchParams({});
        }
    };

    const handlePageChange = (page: number) => {
        setFilters((prev) => ({
            ...prev,
            page,
        }));

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <PageHeader
                title="Explore services"
                description="Find the right services for your event."
            />

            <div className="grid md:grid-cols-[260px_1fr] gap-8">
                <ServiceFilters
                    filters={filters}
                    onChange={handleFilterChange}
                />

                <section>
                    <input
                        placeholder="Search services..."
                        className="w-full border rounded-lg p-3 mb-5"
                        value={filters.search ?? ""}
                        onChange={(e) =>
                            setFilters({
                                ...filters,
                                search: e.target.value,
                                page: 1,
                            })
                        }
                    />

                    {loading ? (
                        <Loading />
                    ) : error ? (
                        <p className="text-red-600">{error}</p>
                    ) : services.length === 0 ? (
                        <p>No services found. Try changing your filters.</p>
                    ) : (
                        <>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {services.map((service) => (
                                    <ServiceCard
                                        key={service._id}
                                        service={service}
                                    />
                                ))}
                            </div>

                            <Pagination
                                currentPage={filters.page ?? 1}
                                totalPages={totalPages}
                                totalItems={totalItems}
                                onPageChange={handlePageChange}
                            />
                        </>
                    )}
                </section>
            </div>
        </div>
    );
};

export default ExploreServicesPage;
