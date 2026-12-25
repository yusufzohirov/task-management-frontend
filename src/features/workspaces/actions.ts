import { api, authHeader } from "@/lib/api";

export async function getWorkspaces() {
  const res = await api.get("/workspaces", authHeader());
  return res.data;
}

export async function createWorkspace(data: object) {
  await api.post("/workspaces", data, authHeader());
}

export async function getMembers(slug) {
  const res = await api.get("/workspaces/" + slug + "/members", authHeader());
  return res.data;
}

export async function inviteMember(slug, data) {
  const res = await api.post("/workspaces/" + slug + "/members/invite", data, authHeader());
  return res.data;
}

export async function removeMember(slug, userId) {
  await api.delete("/workspaces/" + slug + "/members/" + userId, authHeader());
}

export async function getWorkspace(slug) {
  const res = await api.get("/workspaces/" + slug, authHeader());
  return res.data;
}

export async function updateWorkspace(slug, data) {
  await api.patch("/workspaces/" + slug, data, authHeader());
}

export async function changeRole(slug, userId, data) {
  await api.patch("/workspaces/" + slug + "/members/" + userId, data, authHeader());
}

export async function deleteWorkspace(slug) {
  await api.delete("/workspaces/" + slug, authHeader());
}

export async function leaveWorkspace(slug) {
  await api.post("/workspaces/" + slug + "/leave", {}, authHeader());
}
