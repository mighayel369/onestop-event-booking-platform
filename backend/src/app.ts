import express from "express";
import cors from 'cors';
import cookieParser from 'cookie-parser';
import serviceRoutes from "./modules/services/service.routes.js";
import authRoutes from './modules/auth/auth.routes.js'
import bookingRoutes from './modules/bookings/booking.routes.js'
import adminRoutes from "./modules/admin/admin.routes.js"
import { errorHandler } from "./middlewares/errorHandler.js";
const app = express()

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/services", serviceRoutes);
app.use("/api/v1/bookings", bookingRoutes);
app.use("/api/v1/admin", adminRoutes);

app.use(errorHandler);

export default app