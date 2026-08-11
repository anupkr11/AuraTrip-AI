// API Base URL configuration for local & Render production deployment
export const API_BASE_URL = (import.meta.env.VITE_API_URL || "https://auratrip-ai-backend.onrender.com").replace(/\/$/, "");
