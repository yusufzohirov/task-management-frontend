import { api, authHeader } from "@/lib/api";

export async function getProjects(workspaceSlug: string) {
  const res = await api.get(`/workspaces/${workspaceSlug}/projects`, authHeader());
  return res.data;
}

export async function createProject(workspaceSlug: string, data: object) {
  await api.post(`/workspaces/${workspaceSlug}/projects`, data, authHeader());
}

export async function updateProject(slug, id, data) {
  await api.patch("/workspaces/" + slug + "/projects/" + id, data, authHeader());
}

export async function deleteProject(slug, id) {
  await api.delete("/workspaces/" + slug + "/projects/" + id, authHeader());
}

export async function getProjectMembers(slug, id) {
  const res = await api.get("/workspaces/" + slug + "/projects/" + id + "/members", authHeader());
  return res.data;
}

export async function addProjectMember(slug, id, data) {
  await api.post("/workspaces/" + slug + "/projects/" + id + "/members", data, authHeader());
}

export async function removeProjectMember(slug, id, userId) {
  await api.delete("/workspaces/" + slug + "/projects/" + id + "/members/" + userId, authHeader());
}
