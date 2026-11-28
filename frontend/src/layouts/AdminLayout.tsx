import { Outlet } from "react-router-dom";

import AdminSidebar from "../features/admin/components/AdminSidebar.js";
import AdminHeader from "../features/admin/components/AdminHeader.js";

const AdminLayout = () => {
    return (
        <div className="min-h-screen flex bg-gray-100">
            <AdminSidebar />

            <div className="flex-1 min-w-0 flex flex-col">
                <AdminHeader />

                <main className="p-6 flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;