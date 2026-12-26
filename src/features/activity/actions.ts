import { api, authHeader } from "@/lib/api";

export async function getActivity(url, issueId) {
  const res = await api.get(url + "/issues/" + issueId + "/activity", authHeader());
  return res.data.data;
}
