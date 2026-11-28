import { useState } from "react";

import Input from "../../../components/ui/Input.js";
import Button from "../../../components/ui/Button.js";

export interface ServiceFormData {
    title: string;
    category: string;
    description: string;
    pricePerDay: string;
    state: string;
    city: string;
    address: string;
    contactName: string;
    contactEmail: string;
    contactPhone: string;
}

interface ServiceFormProps {
    initialData?: Partial<ServiceFormData>;
    onSubmit: (data: ServiceFormData) => Promise<void>;
}

const emptyForm: ServiceFormData = {
    title: "",
    category: "venue",
    description: "",
    pricePerDay: "",
    state: "",
    city: "",
    address: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
};

const ServiceForm = ({
    initialData,
    onSubmit,
}: ServiceFormProps) => {
    const [form, setForm] = useState<ServiceFormData>({
        ...emptyForm,
        ...initialData,
    });

    const [submitting, setSubmitting] = useState(false);

    const update = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await onSubmit(form);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={submit} className="bg-white p-6 rounded-xl space-y-5">
            <Input label="Service title" name="title" value={form.title} onChange={update} required />

            <div>
                <label className="block mb-2">Category</label>
                <select
                    name="category"
                    value={form.category}
                    onChange={update}
                    className="w-full border rounded-lg p-3"
                >
                    <option value="venue">Venue</option>
                    <option value="hotel">Hotel</option>
                    <option value="caterer">Caterer</option>
                    <option value="photographer">Photographer</option>
                    <option value="dj">DJ</option>
                </select>
            </div>

            <div>
                <label className="block mb-2">Description</label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={update}
                    className="w-full border rounded-lg p-3"
                    rows={4}
                    required
                />
            </div>

            <Input
                label="Price per day"
                name="pricePerDay"
                type="number"
                min="0"
                value={form.pricePerDay}
                onChange={update}
                required
            />

            <h3 className="font-semibold">Location</h3>

            <Input label="State" name="state" value={form.state} onChange={update} required />
            <Input label="City" name="city" value={form.city} onChange={update} required />
            <Input label="Address" name="address" value={form.address} onChange={update} required />

            <h3 className="font-semibold">Contact information</h3>

            <Input label="Contact name" name="contactName" value={form.contactName} onChange={update} required />
            <Input label="Contact email" name="contactEmail" type="email" value={form.contactEmail} onChange={update} required />
            <Input label="Contact phone" name="contactPhone" value={form.contactPhone} onChange={update} required />

            <Button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Save service"}
            </Button>
        </form>
    );
};

export default ServiceForm;