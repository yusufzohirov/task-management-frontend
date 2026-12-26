import { api, authHeader } from "@/lib/api";

export async function getCycles(url) {
  const res = await api.get(url + "/cycles", authHeader());
  return res.data;
}

export async function createCycle(url, data) {
  await api.post(url + "/cycles", data, authHeader());
}

export async function deleteCycle(url, id) {
  await api.delete(url + "/cycles/" + id, authHeader());
}

export async function getCycleIssues(url, id) {
  const res = await api.get(url + "/issues?cycle=" + id, authHeader());
  return res.data.data;
}

export async function addCycleIssue(url, id, data) {
  await api.post(url + "/cycles/" + id + "/issues", data, authHeader());
}

export async function removeCycleIssue(url, id, issueId) {
  await api.delete(url + "/cycles/" + id + "/issues/" + issueId, authHeader());
}
