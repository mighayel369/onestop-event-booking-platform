import { useAuth } from "../../../context/AuthContext.js";
import { useNavigate } from "react-router-dom";

const AdminHeader = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="h-16 bg-white border-b px-6 flex items-center justify-between">
            <h2 className="font-semibold">Admin Panel</h2>

            <div className="flex items-center gap-4">
                <span>{user?.name}</span>

                <button
                    onClick={handleLogout}
                    className="text-red-600"
                >
                    Logout
                </button>
            </div>
        </header>
    );
};

export default AdminHeader;