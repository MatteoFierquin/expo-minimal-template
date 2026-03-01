import { useMutation } from "@tanstack/react-query";
import api from "../services/api";
import { useAuthStore, User } from "../stores/useAuthStore";

interface LoginCredentials {
  email: string;
  password?: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

export const loginFn = async (
  credentials: LoginCredentials,
): Promise<LoginResponse> => {
  const { data } = await api.post("/login", credentials);
  return data;
};

export function useLogin() {
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: loginFn,
    onSuccess: async (data) => {
      // On success, save the token and user in the store
      await login(data.token, data.user);
    },
  });
}
