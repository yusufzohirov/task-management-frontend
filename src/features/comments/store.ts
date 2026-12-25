import { create } from "zustand";
import { getComments } from "@/features/comments/actions";

export const useCommentStore = create(() => ({
  openId: "",
  comments: [{ id: "", body: "", deleted_at: "" }],
}));

export async function loadComments(url, id) {
  const comments = await getComments(url, id);

  useCommentStore.setState({ openId: id, comments: comments });
}
