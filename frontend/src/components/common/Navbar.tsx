import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.js";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="border-b bg-white">
            <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold text-indigo-600">
                    Onestop
                </Link>

                <div className="flex items-center gap-6">
                    <Link to="/">Home</Link>
                    <Link to="/services">Explore</Link>

                    {user?.role === "user" && (
                        <Link to="/my-bookings">My bookings</Link>
                    )}

                    {user ? (
                        <>
                            {user.role === "admin" && (
                                <Link to="/admin/dashboard">Admin dashboard</Link>
                            )}

                            <button onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Sign up</Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;