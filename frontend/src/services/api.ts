import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8001";

const api = axios.create({
  baseURL,
  timeout: 120_000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
