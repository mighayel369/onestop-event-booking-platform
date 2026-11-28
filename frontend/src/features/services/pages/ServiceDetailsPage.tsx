import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { serviceService } from "../serviceService.js";
import type { Service } from "../../../types/service.types.js";

import Loading from "../../../components/common/Loading.js";

const ServiceDetailsPage = () => {
    const { serviceId } = useParams();

    const [service, setService] = useState<Service | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadService = async () => {
            if (!serviceId) return;

            try {
                const result = await serviceService.getServiceById(serviceId);
                setService(result);
            } finally {
                setLoading(false);
            }
        };

        void loadService();
    }, [serviceId]);

    if (loading) return <Loading />;

    if (!service) {
        return <p className="p-10">Service not found.</p>;
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-10">
            <div className="bg-gray-100 rounded-xl h-80 mb-8" />

            <div className="grid md:grid-cols-[1fr_320px] gap-10">
                <section>
                    <p className="text-indigo-600 capitalize">{service.category}</p>

                    <h1 className="text-3xl font-bold mt-2">
                        {service.title}
                    </h1>

                    <p className="text-gray-500 mt-2">
                        {service.location.city}, {service.location.state}
                    </p>

                    <h2 className="font-semibold text-xl mt-8">Description</h2>
                    <p className="text-gray-600 mt-3">{service.description}</p>

                    <h2 className="font-semibold text-xl mt-8">Contact details</h2>
                    <p>{service.contactName}</p>
                    <p>{service.contactEmail}</p>
                    <p>{service.contactPhone}</p>
                </section>

                <aside className="border rounded-xl p-6 h-fit">
                    <p className="text-2xl font-bold">
                        ₹{service.pricePerDay.toLocaleString("en-IN")}
                    </p>

                    <p className="text-gray-500">Per day</p>

                    <Link
                        to={`/services/${service._id}/book`}
                        className="block text-center bg-indigo-600 text-white rounded-lg p-3 mt-6"
                    >
                        Book this service
                    </Link>
                </aside>
            </div>
        </div>
    );
};

export default ServiceDetailsPage;