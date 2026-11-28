import { useEffect, useState } from "react";

import PageHeader from "../../../components/common/PageHeader.js";
import Loading from "../../../components/common/Loading.js";

import { adminService } from "../adminService.js";

interface DashboardData {
    totalServices: number;
    totalBookings: number;
    upcomingBookings: number;
    recentBookings: {
        _id: string;
        serviceTitle: string;
        customerName: string;
        totalPrice: number;
    }[];
}

const AdminDashboardPage = () => {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const result = await adminService.getDashboard();
                setData(result.data);
            } finally {
                setLoading(false);
            }
        };

        void loadDashboard();
    }, []);

    if (loading) return <Loading />;

    if (!data) return <p>Unable to load dashboard.</p>;

    const cards = [
        { title: "Total services", value: data.totalServices },
        { title: "Total bookings", value: data.totalBookings },
        { title: "Upcoming bookings", value: data.upcomingBookings },
    ];

    return (
        <div>
            <PageHeader
                title="Dashboard"
                description="Overview of your Onestop platform."
            />

            <div className="grid sm:grid-cols-3 gap-5">
                {cards.map((card) => (
                    <div key={card.title} className="bg-white rounded-xl p-6 shadow-sm">
                        <p className="text-gray-500">{card.title}</p>
                        <h2 className="text-3xl font-bold mt-3">{card.value}</h2>
                    </div>
                ))}
            </div>

            <section className="bg-white rounded-xl p-6 mt-8">
                <h2 className="text-xl font-semibold mb-5">Recent bookings</h2>

                {data.recentBookings.map((booking) => (
                    <div
                        key={booking._id}
                        className="border-b py-3 flex justify-between gap-4"
                    >
                        <div>
                            <p className="font-medium">{booking.serviceTitle}</p>
                            <p className="text-gray-500 text-sm">{booking.customerName}</p>
                        </div>

                        <p className="font-semibold">
                            ₹{booking.totalPrice.toLocaleString("en-IN")}
                        </p>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default AdminDashboardPage;