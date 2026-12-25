import axios from "axios";

export const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL });

export function getToken(name) {
  const cookie = document.cookie.split("; ").find((e) => e.startsWith(name + "="));
  return cookie ? cookie.split("=")[1] : "";
}

export function authHeader() {
  const token = getToken("access_token");
  return { headers: { Authorization: "Bearer " + token } };
}

export function saveTokens(data) {
  document.cookie = "access_token=" + data.access_token + "; path=/; max-age=604800";
  document.cookie = "refresh_token=" + data.refresh_token + "; path=/; max-age=604800";
}

export function clearTokens() {
  document.cookie = "access_token=; path=/; max-age=0";
  document.cookie = "refresh_token=; path=/; max-age=0";
}
