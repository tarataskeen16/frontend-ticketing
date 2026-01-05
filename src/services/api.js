import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Interceptor
 * Akan jalan SETIAP request
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    // kalau endpoint butuh login
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
