import { Link } from "react-router-dom";

import type { Service } from "../../types/service.types.js";

interface ServiceCardProps {
    service: Service;
}

const ServiceCard = ({ service }: ServiceCardProps) => {
    return (
        <article className="bg-white rounded-xl border overflow-hidden">
            <div className="p-4">
                <p className="text-sm text-indigo-600 capitalize">
                    {service.category}
                </p>

                <h3 className="font-semibold text-lg mt-1">
                    {service.title}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                    {service.location.city}, {service.location.state}
                </p>

                <p className="font-semibold mt-3">
                    ₹{service.pricePerDay.toLocaleString("en-IN")}
                    <span className="text-gray-500 text-sm font-normal">
                        {" "} / day
                    </span>
                </p>

                <Link
                    to={`/services/${service._id}`}
                    className="block text-center bg-indigo-600 text-white rounded-lg py-2 mt-4"
                >
                    View details
                </Link>
            </div>
        </article>
    );
};

export default ServiceCard;