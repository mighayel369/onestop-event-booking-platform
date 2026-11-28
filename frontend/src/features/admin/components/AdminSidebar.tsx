import { NavLink } from "react-router-dom";

const links = [
    { label: "Dashboard", path: "/admin/dashboard" },
    { label: "Manage Services", path: "/admin/services" },
    { label: "Manage Bookings", path: "/admin/bookings" },
];

const AdminSidebar = () => {
    return (
        <aside className="w-64 bg-gray-950 text-white min-h-screen p-5">
            <h2 className="text-2xl font-bold mb-10">Onestop Admin</h2>

            <nav className="flex flex-col gap-2">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `p-3 rounded-lg ${isActive
                                ? "bg-indigo-600"
                                : "hover:bg-gray-800"
                            }`
                        }
                    >
                        {link.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default AdminSidebar;