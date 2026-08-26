import {
  LoginPayload,
  RegisterPayload,
  AuthResponse,
  User,
} from "./types";

async function request<T>(path: string, payload: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const detail = Array.isArray(data.detail)
      ? data.detail.map((item: { msg?: string }) => item.msg).filter(Boolean).join(", ")
      : data.detail;
    throw new Error(
      detail ||
        data.message ||
        (res.status === 401 ? "Invalid email or password" : `Request failed (${res.status})`)
    );
  }

  return data;
}

export async function login(
  payload: LoginPayload
): Promise<AuthResponse> {
  return request<AuthResponse>("/api/airplane-auth/login", payload);
}

export async function register(
  payload: RegisterPayload
): Promise<User> {
  return request<User>("/api/airplane-auth/register", payload);
}