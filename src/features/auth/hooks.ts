import { useMutation } from "@tanstack/react-query";
import { login, register } from "./service";
import { AuthResponse, LoginPayload, RegisterPayload, User } from "./types";

export function useLogin() {
  return useMutation<AuthResponse, Error, LoginPayload>({
    mutationFn: login,
  });
}

export function useRegister() {
  return useMutation<User, Error, RegisterPayload>({
    mutationFn: register,
  });
}