import { User } from "@prisma/client";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type UserSummary = Pick<User, "id" | "name" | "image">;

export const useUsers = () =>
  useQuery<UserSummary[]>({
    queryKey: ["users"],
    queryFn: () => axios.get<UserSummary[]>("/api/users").then((res) => res.data),
    staleTime: 60 * 60 * 1000, // 60min
    retry: 3,
  });