# Expo Minimal Template

A robust, production-ready Expo React Native template designed for quick scaffolding.

## Features Included
- **UI & Styling:** NativeWind (Tailwind CSS v3) configured with custom UI Boilerplate (`Button`, `Input`, `Typography`, `ScreenWrapper`).
- **State Management & Auth:** `zustand` combined with `expo-secure-store` for persistent authentication and global state.
- **Data Fetching:** `@tanstack/react-query` pre-configured for caching and server-state management.
- **Networking:** `axios` with interceptors ready for Bearer token injection and automatic 401 logouts.
- **Localization:** `react-i18next` and `expo-localization` setup with simple `en` and `fr` JSON dictionaries.
- **Routing:** Expo Router.

---

## Directory Structure

All application code lives inside the `src/` directory to separate it from config files.

```text
src/
├── app/               # Expo Router screens (file-based routing) and Root Layout.
├── components/
│   └── ui/            # Reusable UI components (Buttons, Inputs, Typography, etc.)
├── constants/         # Theme colors, layout measurements, and static configuration.
├── hooks/             # Custom React Hooks (e.g. useCurrentUser).
├── i18n/              # Localization configuration and standard language JSON dictionaries.
├── services/          # API clients, queryClient configuration, and external service abstractions.
├── stores/            # Zustand global state stores (useAuthStore).
└── types/             # Clean TypeScript interfaces and shared types.
```

---

## Expected Backend Structure

This template is already wired up to talk to a standard token-based JSON API (like Laravel Sanctum, Node.js + JWT, etc.). 

### 1. Authentication Flow
The Axios instance (`src/services/api.ts`) expects to communicate using standard `Authorization: Bearer <token>` headers. 

- On a successful login (managed via your custom login form to `useAuthStore.getState().login(token, user)`), the token is saved into SecureStore.
- The `api` Axios interceptor automatically attaches this token to all future outgoing requests.

### 2. The `/me` Endpoint
The template includes an example React Query hook (`src/hooks/useCurrentUser.ts`) that fetches the currently authenticated user by hitting:
`GET /me`

**Expected JSON Response:**
```json
{
  "id": "123",
  "email": "user@example.com",
  "name": "Jane Doe"
}
```

### 3. Handling Expirations (401 Unauthorized)
If your backend API token expires or is rejected, the backend should return a standard HTTP `401 Unauthorized` status code. The Axios response interceptor is pre-configured to detect this `401` status and will **automatically log the user out** on the frontend, wiping the local SecureStore token.
