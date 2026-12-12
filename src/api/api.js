import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://staruniversalgroup-be.onrender.com/api", // backend base URL
  headers: {
    "Content-Type": "application/json",
  },
  // Allow enough time for Render free-tier cold starts on first request
  timeout: 35000,
});

export default api;
