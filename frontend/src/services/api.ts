
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (axios.isAxiosError(error)) {
      const backendMessage = error.response?.data?.message;

      if (backendMessage) {
        error.message = backendMessage;
      } else if (!error.response) {
        error.message = "Unable to connect to the server.";
      }
    }

    return Promise.reject(error);
  }
);
