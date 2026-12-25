import { api, authHeader } from "@/lib/api";

export async function getComments(url, id) {
  const res = await api.get(url + "/issues/" + id + "/comments", authHeader());
  return res.data;
}

export async function createComment(url, id, data) {
  await api.post(url + "/issues/" + id + "/comments", data, authHeader());
}

export async function updateComment(url, id, commentId, data) {
  await api.patch(url + "/issues/" + id + "/comments/" + commentId, data, authHeader());
}

export async function deleteComment(url, id, commentId) {
  await api.delete(url + "/issues/" + id + "/comments/" + commentId, authHeader());
}
