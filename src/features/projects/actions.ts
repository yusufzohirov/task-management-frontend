import { api, authHeader } from "@/lib/api";

export async function getProjects(workspaceSlug: string) {
  const res = await api.get(`/workspaces/${workspaceSlug}/projects`, authHeader());
  return res.data;
}

export async function createProject(workspaceSlug: string, data: object) {
  await api.post(`/workspaces/${workspaceSlug}/projects`, data, authHeader());
}
