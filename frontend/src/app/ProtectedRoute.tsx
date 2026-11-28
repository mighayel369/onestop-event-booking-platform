import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";
import Loading from "../components/common/Loading.js";
import type { UserRole } from "../types/auth.types.js";

interface RoleRouteProps {
    allowedRoles?: UserRole[];
}

export const ProtectedRoute = ({
    allowedRoles,
}: RoleRouteProps) => {
    const { user, loading, isAuthenticated } = useAuth();

    const location = useLocation();

    if (loading) {
        return <Loading />;
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    if (allowedRoles && !allowedRoles.includes(user!.role)) {
        return (
            <Navigate
                to={user!.role === "admin" ? "/admin/dashboard" : "/"}
                replace
            />
        );
    }

    return <Outlet />;
};