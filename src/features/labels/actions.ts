import { api, authHeader } from "@/lib/api";

export async function getLabels(url) {
  const res = await api.get(url + "/labels", authHeader());
  return res.data;
}

export async function createLabel(url, data) {
  await api.post(url + "/labels", data, authHeader());
}

export async function deleteLabel(url, id) {
  await api.delete(url + "/labels/" + id, authHeader());
}

export async function getLabelIssues(url, id) {
  const res = await api.get(url + "/issues?label=" + id + "&label=" + id, authHeader());
  return res.data.data;
}

export async function addLabel(url, issueId, data) {
  await api.post(url + "/issues/" + issueId + "/labels", data, authHeader());
}

export async function removeLabel(url, issueId, id) {
  await api.delete(url + "/issues/" + issueId + "/labels/" + id, authHeader());
}
