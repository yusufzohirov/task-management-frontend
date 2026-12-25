import { api, authHeader } from "@/lib/api";

export async function getInvite(token) {
  const res = await api.get("/invites/" + token);
  return res.data;
}

export async function acceptInvite(token) {
  await api.post("/invites/" + token + "/accept", {}, authHeader());
}
