import {
    createBrowserRouter,
    Navigate,
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout.js";
import AdminLayout from "../layouts/AdminLayout.js";
import AuthLayout from "../layouts/AuthLayout.js";

import { ProtectedRoute } from "./ProtectedRoute.js";


import HomePage from "../features/home/pages/HomePage.js";
import ExploreServicesPage from "../features/services/pages/ExploreServicesPage.js";
import ServiceDetailsPage from "../features/services/pages/ServiceDetailsPage.js";

import CreateBookingPage from "../features/bookings/pages/CreateBookingPage.js";
import BookingConfirmationPage from "../features/bookings/pages/BookingConfirmationPage.js";
import MyBookingsPage from "../features/bookings/pages/MyBookingsPage.js";


import LoginPage from "../features/auth/pages/LoginPage.js";
import RegisterPage from "../features/auth/pages/RegisterPage.js";


import AdminDashboardPage from "../features/admin/pages/AdminDashboardPage.js";
import ManageServicesPage from "../features/admin/pages/ManageServicesPage.js";
import ServiceFormPage from "../features/admin/pages/ServiceFormPage.js";
import ManageBookingsPage from "../features/admin/pages/ManageBookingsPage.js";

export const router = createBrowserRouter([
    // Authentication pages
    {
        element: <AuthLayout />,
        children: [
            {
                path: "/login",
                element: <LoginPage />,
            },
            {
                path: "/register",
                element: <RegisterPage />,
            },
        ],
    },

    {
        element: <MainLayout />,
        children: [
            {
                path: "/",
                element: <HomePage />,
            },
            {
                path: "/services",
                element: <ExploreServicesPage />,
            },
            {
                path: "/services/:serviceId",
                element: <ServiceDetailsPage />,
            },

            {
                element: <ProtectedRoute allowedRoles={["user"]} />,
                children: [
                    {
                        path: "/services/:serviceId/book",
                        element: <CreateBookingPage />,
                    },
                    {
                        path: "/bookings/:bookingId/confirmation",
                        element: <BookingConfirmationPage />,
                    },
                    {
                        path: "/my-bookings",
                        element: <MyBookingsPage />,
                    },
                ],
            },
        ],
    },

    {
        element: <ProtectedRoute allowedRoles={["admin"]} />,
        children: [
            {
                path: "/admin",
                element: <AdminLayout />,
                children: [
                    {
                        index: true,
                        element: <Navigate to="dashboard" replace />,
                    },
                    {
                        path: "dashboard",
                        element: <AdminDashboardPage />,
                    },
                    {
                        path: "services",
                        element: <ManageServicesPage />,
                    },
                    {
                        path: "services/new",
                        element: <ServiceFormPage />,
                    },
                    {
                        path: "services/:serviceId/edit",
                        element: <ServiceFormPage />,
                    },
                    {
                        path: "bookings",
                        element: <ManageBookingsPage />,
                    },
                ],
            },
        ],
    },
]);