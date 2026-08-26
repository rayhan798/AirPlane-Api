import { getToken } from "./auth";

const API_URL =
  (process.env.NEXT_PUBLIC_API_URL || "https://airplane.ictbangladesh.bd/api/v1").replace(/\/$/, "");

interface FetchOptions extends RequestInit {
  token?: string;
}

export async function apiFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token: customToken, headers, ...rest } = options;

  const token = customToken || getToken();

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...rest,

    credentials: "omit",

    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => null);

    if (res.status === 401 && typeof window !== "undefined") {
    }

    const detail = Array.isArray(error?.detail)
      ? error.detail.map((item: { msg?: string }) => item.msg).filter(Boolean).join(", ")
      : error?.detail;
    throw new Error(detail || error?.message || `API request failed (${res.status})`);
  }

  return res.json();
}