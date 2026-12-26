import { api, authHeader } from "@/lib/api";

export async function getModules(url) {
  const res = await api.get(url + "/modules", authHeader());
  return res.data;
}

export async function createModule(url, data) {
  await api.post(url + "/modules", data, authHeader());
}

export async function deleteModule(url, id) {
  await api.delete(url + "/modules/" + id, authHeader());
}

export async function getModuleIssues(url, id) {
  const res = await api.get(url + "/issues?module=" + id, authHeader());
  return res.data.data;
}

export async function addModuleIssue(url, id, data) {
  await api.post(url + "/modules/" + id + "/issues", data, authHeader());
}

export async function removeModuleIssue(url, id, issueId) {
  await api.delete(url + "/modules/" + id + "/issues/" + issueId, authHeader());
}
