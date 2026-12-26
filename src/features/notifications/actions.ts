import { api, authHeader } from "@/lib/api";

export async function getNotifications(slug) {
  const res = await api.get("/workspaces/" + slug + "/notifications", authHeader());
  return res.data.data;
}

export async function readNotification(slug, id) {
  await api.post("/workspaces/" + slug + "/notifications/" + id + "/read", {}, authHeader());
}

export async function readAllNotifications(slug) {
  await api.post("/workspaces/" + slug + "/notifications/read-all", {}, authHeader());
}
