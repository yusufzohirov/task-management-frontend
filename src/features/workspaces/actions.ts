import { api, authHeader } from "@/lib/api";

export async function getWorkspaces() {
  const res = await api.get("/workspaces", authHeader());
  return res.data;
}

export async function createWorkspace(data: object) {
  await api.post("/workspaces", data, authHeader());
}
