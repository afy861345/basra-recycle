import axios from "axios";

const HOST = import.meta.env.VITE_HOST;

export const api = axios.create({
  baseURL: `https://${HOST}/api`,
});

// Add interceptor to always include token
api.interceptors.request.use(
(config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = token;
  return config;
});
