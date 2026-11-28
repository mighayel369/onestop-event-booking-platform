export const ERROR_MESSAGES = {

    UNAUTHORIZED: "Unauthorized user",
    AUTHENTICATION_TOKEN_REQUIRED: "Authentication token required",
    INVALID_AUTHENTICATION_TOKEN: "Invalid authentication token",
    INVALID_OR_EXPIRED_TOKEN: "Invalid or expired authentication token",
    USER_ACCOUNT_NOT_FOUND: "User account not found",
    ACCOUNT_BLOCKED: "Your account has been blocked",
    INVALID_CREDENTIALS: "Invalid email or password",
    TOKEN_INVALID: "Token verification failed",


    AUTHENTICATION_REQUIRED: "Authentication required",
    ACCESS_FORBIDDEN: "You are not authorized to access this resource",


    MONGO_URI_MISSING: "MONGO_URI is not defined in environment variables",


    IMAGE_FILE_REQUIRED: "No image file uploaded.",
    IMAGE_NOT_FOUND: "Target gallery image not found.",
    IMAGE_ID_REQUIRED: "Image ID parameter is required for deletion.",
    IMAGE_ALREADY_DELETED: "Image not found or already deleted.",
    IMAGE_REORDER_DATA_REQUIRED: "No reorder dataset provided.",


    INTERNAL_SERVER_ERROR: "Internal server error",
    VALIDATION_ERROR: "Validation failed",
    RESOURCE_NOT_FOUND: "Resource not found",
    ROUTE_NOT_FOUND: "Route not found",


    CLOUDINARY_UPLOAD_FAILED: "Failed to upload image.",
    CLOUDINARY_EMPTY_RESPONSE: "Cloud storage provider returned an empty response.",


    VALIDATION_FAILED: "Validation failed",
    INVALID_FILE_FORMAT: "Invalid file format. Only images are allowed!",
    IMAGE_REQUIRED: "Please upload at least one image.",
    INVALID_IMAGE_DATA: "Each uploaded image must have a corresponding title.",

    INVALID_BOOKING_ID: "Invalid booking ID",
    BOOKING_NOT_FOUND: "Booking not found",

    REGISTRATION_SUCCESS: "Registration successful",
    LOGIN_SUCCESS: "Login successful",
    USER_DETAILS_FETCHED: "User details fetched successfully",

    EMAIL_ALREADY_REGISTERED: "Email already registered",
    INVALID_EMAIL_OR_PASSWORD: "Invalid email or password",

    INVALID_SERVICE_ID: "Invalid service ID",
    INVALID_ID: "Invalid ID",


    BOOKING_NOT_FOUND_OR_ALREADY_PROCESSED: "Booking not found or already processed",
    BOOKING_NOT_FOUND_OR_CANNOT_BE_CANCELLED: "Booking not found or cannot be cancelled",

    BOOKING_DATE_CONFLICT: "Another booking has already been confirmed for these dates",
    BOOKING_UNAVAILABLE: "Service is not available for the selected dates",
    BOOKING_UPDATE_FAILED: "Booking could not be updated",

    BOOKING_REQUEST_SUBMITTED: "Booking request submitted successfully",
    BOOKING_CANCELLED_SUCCESS: "Booking cancelled successfully",
    BOOKING_CONFIRMED_SUCCESS: "Booking confirmed successfully",
    BOOKING_REJECTED_SUCCESS: "Booking rejected successfully",

    SERVICE_NOT_FOUND: "Service not found",


    MIN_PRICE_EXCEEDS_MAX_PRICE: "Minimum price cannot exceed maximum price",

    SERVICE_CREATED_SUCCESS: "Service created successfully",
    SERVICE_UPDATED_SUCCESS: "Service updated successfully",
    SERVICE_DEACTIVATED_SUCCESS: "Service deactivated successfully",
} as const;