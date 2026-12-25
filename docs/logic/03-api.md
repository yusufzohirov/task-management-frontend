# Логика 3 — Auth: register, login, logout, профиль

Структура автора: `axios`, токены в `localStorage` (решение автора; расходится с правилом команды про `httpOnly` cookies). Без `interceptors`: заголовок даёт `authHeader()`.

## `src/lib/api.ts`

```ts
import axios from "axios";

export const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL });

export function authHeader() {
  const token = localStorage.getItem("access_token");
  return { headers: { Authorization: "Bearer " + token } };
}

export function saveTokens(data: { access_token: string; refresh_token: string }) {
  localStorage.setItem("access_token", data.access_token);
  localStorage.setItem("refresh_token", data.refresh_token);
}

export function clearTokens() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}
```

## `src/features/auth/actions.ts`

```ts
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
```

## Дальше

Закрытые страницы (без токена на `/login`), refresh при ответе 401, подключить профиль и смену пароля.
