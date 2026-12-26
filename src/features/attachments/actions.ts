import axios from "axios";
import { api, authHeader } from "@/lib/api";

export async function getAttachments(url, issueId) {
  const res = await api.get(url + "/issues/" + issueId + "/attachments", authHeader());
  return res.data;
}

export async function createAttachment(url, issueId, file) {
  const info = {
    file_name: file.name,
    file_size: file.size,
    mime_type: file.type,
  };

  const res = await api.post(url + "/issues/" + issueId + "/attachments", info, authHeader());
  return res.data.upload;
}

export async function sendFile(upload, file) {
  await axios.put(upload.url, file, { headers: upload.headers });
}

export async function deleteAttachment(url, id) {
  await api.delete(url + "/attachments/" + id, authHeader());
}
