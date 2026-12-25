import { api, authHeader } from "@/lib/api";

export async function createState(url, data) {
  await api.post(url + "/states", data, authHeader());
}

export async function updateState(url, id, data) {
  await api.patch(url + "/states/" + id, data, authHeader());
}

export async function deleteState(url, id) {
  await api.delete(url + "/states/" + id, { headers: authHeader().headers, data: {} });
}
