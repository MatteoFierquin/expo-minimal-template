import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export interface UserResponse {
  id: string;
  email: string;
  name: string;
}

export const fetchCurrentUser = async (): Promise<UserResponse> => {
  const { data } = await api.get("/me");
  return data;
};

export function useCurrentUser(enabled = true) {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchCurrentUser,
    enabled,
  });
}
