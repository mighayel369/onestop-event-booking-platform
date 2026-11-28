import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import PageHeader from "../../../components/common/PageHeader.js";
import Loading from "../../../components/common/Loading.js";

import ServiceForm from "../components/ServiceForm.js";
import type { ServiceFormData } from "../components/ServiceForm.js";

import { adminService } from "../adminService.js";
import { serviceService } from "../../services/serviceService.js";

const ServiceFormPage = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();

    const isEditing = Boolean(serviceId);

    const [initialData, setInitialData] =
        useState<Partial<ServiceFormData> | undefined>();

    const [loading, setLoading] = useState(isEditing);

    useEffect(() => {
        if (!serviceId) return;

        const loadService = async () => {
            try {
                const service = await serviceService.getServiceById(serviceId);

                setInitialData({
                    title: service.title,
                    category: service.category,
                    description: service.description,
                    pricePerDay: String(service.pricePerDay),
                    state: service.location.state,
                    city: service.location.city,
                    address: service.location.address,
                    contactName: service.contactName,
                    contactEmail: service.contactEmail,
                    contactPhone: service.contactPhone,
                });
            } finally {
                setLoading(false);
            }
        };

        void loadService();
    }, [serviceId]);

    const handleSubmit = async (form: ServiceFormData) => {
        const payload = {
            title: form.title,
            category: form.category,
            description: form.description,
            pricePerDay: Number(form.pricePerDay),
            location: {
                state: form.state,
                city: form.city,
                address: form.address,
            },
            contactName: form.contactName,
            contactEmail: form.contactEmail,
            contactPhone: form.contactPhone,
        };

        if (serviceId) {
            await adminService.updateService(serviceId, payload);
        } else {
            await adminService.createService(payload);
        }

        navigate("/admin/services");
    };

    if (loading) return <Loading />;

    return (
        <div className="max-w-3xl">
            <PageHeader
                title={isEditing ? "Edit service" : "Add new service"}
                description="Enter the service details below."
            />

            <ServiceForm
                initialData={initialData}
                onSubmit={handleSubmit}
            />
        </div>
    );
};

export default ServiceFormPage;