import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/common/PageHeader.js";
import Button from "../../../components/ui/Button.js";
import Loading from "../../../components/common/Loading.js";
import Pagination from "../../../components/common/Pagination.js";

import { adminService } from "../adminService.js";

import type { Service } from "../../../types/service.types.js";

const ManageServicesPage = () => {
    const [services, setServices] = useState<Service[]>([]);

    const [search, setSearch] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadServices = async () => {
            try {
                setLoading(true);

                const result = await adminService.getServices({
                    page,
                    limit: 10,
                    search: appliedSearch || undefined,
                });

                setServices(result.data);
                setTotalPages(result.pagination.totalPages);
                setTotalItems(result.pagination.total);
            } catch (error) {
                console.error("Failed to load services:", error);
            } finally {
                setLoading(false);
            }
        };

        void loadServices();
    }, [page, appliedSearch]);

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setPage(1);
        setAppliedSearch(search.trim());
    };

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
    };

    const handleDelete = async (id: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this service?"
        );

        if (!confirmed) return;

        try {
            await adminService.deleteService(id);

            if (services.length === 1 && page > 1) {
                setPage((prev) => prev - 1);
            } else {
                const result = await adminService.getServices({
                    page,
                    limit: 10,
                    search: appliedSearch || undefined,
                });

                setServices(result.data);
                setTotalPages(result.pagination.totalPages);
                setTotalItems(result.pagination.total);
            }
        } catch (error) {
            console.error("Failed to delete service:", error);
        }
    };

    if (loading) return <Loading />;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <PageHeader
                    title="Manage services"
                    description="Add, edit and remove platform services."
                />

                <Link to="/admin/services/new">
                    <Button>Add service</Button>
                </Link>
            </div>

            <form
                onSubmit={handleSearch}
                className="flex gap-3 mb-6"
            >
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search services by title or description..."
                    className="flex-1 border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                >
                    Search
                </button>
            </form>

            <div className="bg-white rounded-xl border overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="p-4">Title</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Location</th>
                            <th className="p-4">Price/day</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {services.map((service) => (
                            <tr key={service._id} className="border-t">
                                <td className="p-4">{service.title}</td>

                                <td className="p-4 capitalize">
                                    {service.category}
                                </td>

                                <td className="p-4">
                                    {service.location.city}
                                </td>

                                <td className="p-4">
                                    ₹{service.pricePerDay.toLocaleString("en-IN")}
                                </td>

                                <td className="p-4">
                                    <div className="flex gap-3">
                                        <Link
                                            className="text-indigo-600"
                                            to={`/admin/services/${service._id}/edit`}
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            className="text-red-600"
                                            onClick={() =>
                                                void handleDelete(service._id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {services.length === 0 && (
                    <p className="p-6 text-center text-gray-500">
                        No services found.
                    </p>
                )}

                {totalItems > 0 && (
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
        </div>
    );
};

export default ManageServicesPage;
