import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { useAuthStore } from "../stores/useAuthStore";
import config from "./config";

type RequestConfigWithRetry = AxiosRequestConfig & {
  _retry?: boolean;
  _skipAuthInject?: boolean;
};

/** Axios instance shared across the whole app. */
const api = axios.create({
  baseURL: config.BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15_000,
});

// ─── Request interceptor ──────────────────────────────────────────────────────
api.interceptors.request.use((req) => {
  const cfg = req as RequestConfigWithRetry;
  // Allow callers (e.g. /refresh) to supply their own Authorization header.
  if (!cfg._skipAuthInject) {
    const token = useAuthStore.getState().token;
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
  }
  console.log(
    "[API] -->",
    req.method?.toUpperCase(),
    (req.baseURL ?? "") + (req.url ?? ""),
  );
  return req;
});

// ─── Response interceptor ─────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => {
    console.log("[API] <--", response.status, response.config.url);

    // Automatically unwrap the response if it matches { message, data, success }
    const resData = response.data;
    if (
      resData &&
      typeof resData === "object" &&
      "data" in resData &&
      "success" in resData
    ) {
      // Reassign unwrapped data back to the response object.
      // This means hooks will just receive the inner `data` directly.
      response.data = resData.data;
    }

    return response;
  },
  async (error: AxiosError) => {
    console.log("[API] <-- Error", error.response?.status, error.config?.url);
    if (error.response?.status === 401) {
      // Automatically log out if the token has expired
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  },
);

export default api;
