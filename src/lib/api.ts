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
