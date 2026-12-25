import { api, authHeader } from "@/lib/api";

export async function getComments(url = "", id = "") {
  const res = await api.get(url + "/issues/" + id + "/comments", authHeader());
  return res.data;
}

export async function createComment(url = "", id = "", data = {}) {
  await api.post(url + "/issues/" + id + "/comments", data, authHeader());
}
