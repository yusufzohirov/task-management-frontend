import { api, authHeader } from "@/lib/api";

export async function getIssues(url, search) {
  const res = await api.get(url + "/issues?search=" + encodeURIComponent(search), authHeader());
  return res.data.data;
}

export async function getStates(url) {
  const res = await api.get(url + "/states", authHeader());
  return res.data;
}

export async function createIssue(url, data) {
  await api.post(url + "/issues", data, authHeader());
}

export async function deleteIssue(url, id) {
  await api.delete(url + "/issues/" + id, authHeader());
}

export async function updateIssue(url, id, data) {
  await api.patch(url + "/issues/" + id, data, authHeader());
}

export async function getAssigneeIssues(url, userId) {
  const res = await api.get(url + "/issues?assignee=" + userId + "&assignee=" + userId, authHeader());
  return res.data.data;
}

export async function addAssignee(url, issueId, data) {
  await api.post(url + "/issues/" + issueId + "/assignees", data, authHeader());
}

export async function removeAssignee(url, issueId, userId) {
  await api.delete(url + "/issues/" + issueId + "/assignees/" + userId, authHeader());
}

export async function getRelations(url, id) {
  const res = await api.get(url + "/issues/" + id + "/relations", authHeader());
  return res.data.relates_to;
}

export async function createRelation(url, id, data) {
  await api.post(url + "/issues/" + id + "/relations", data, authHeader());
}

export async function deleteRelation(url, id, linkId) {
  await api.delete(url + "/issues/" + id + "/relations/" + linkId, authHeader());
}
