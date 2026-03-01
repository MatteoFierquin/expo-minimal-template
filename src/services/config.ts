/**
 * Central place for all environment / runtime config.
 * Replace BASE_URL with your actual backend URL.
 */
const config = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8000/api",
} as const;

export default config;
