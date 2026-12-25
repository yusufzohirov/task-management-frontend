import { api, authHeader } from "@/lib/api";

export async function getIssues(url = "", search = "") {
  const res = await api.get(url + "/issues?search=" + encodeURIComponent(search), authHeader());
  return res.data.data;
}

export async function getStates(url = "") {
  const res = await api.get(url + "/states", authHeader());
  return res.data;
}

export async function createIssue(url = "", data = {}) {
  await api.post(url + "/issues", data, authHeader());
}

export async function deleteIssue(url = "", id = "") {
  await api.delete(url + "/issues/" + id, authHeader());
}

export async function updateIssue(url = "", id = "", data = {}) {
  await api.patch(url + "/issues/" + id, data, authHeader());
}
