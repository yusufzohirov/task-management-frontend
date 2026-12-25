import { api, authHeader, clearTokens, saveTokens } from "@/lib/api";

export async function login(data: object) {
  const res = await api.post("/auth/login", data);
  saveTokens(res.data);
}

export async function register(data: object) {
  const res = await api.post("/auth/register", data);
  saveTokens(res.data);
}

export async function logout() {
  const refresh_token = localStorage.getItem("refresh_token");
  await api.post("/auth/logout", { refresh_token }).catch(() => {});
  clearTokens();
}

export async function getMe() {
  const res = await api.get("/auth/me", authHeader());
  return res.data;
}

export async function updateMe(data: object) {
  const res = await api.patch("/auth/me", data, authHeader());
  return res.data;
}

export async function changePassword(data: object) {
  await api.post("/auth/change-password", data, authHeader());
}

export async function refresh() {
  const refresh_token = localStorage.getItem("refresh_token");

  try {
    const res = await api.post("/auth/refresh", { refresh_token });
    saveTokens(res.data);
  } catch {
    // не получилось: оставляем старые токены
  }
}
