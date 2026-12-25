"use client";

import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createComment, deleteComment, updateComment } from "@/features/comments/actions";
import { loadComments, useCommentStore } from "@/features/comments/store";

function CommentList({ id }) {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const openId = useCommentStore((store) => store.openId);
  const comments = useCommentStore((store) => store.comments);

  async function handleShow() {
    try {
      await loadComments(url, id);
    } catch {
    }
  }

  const { register, handleSubmit, getValues, reset } = useForm({ defaultValues: { body: "" } });

  async function handleAdd() {
    const body = getValues("body");

    if (body) {
      try {
        await createComment(url, id, { body: body });
        reset();
        await loadComments(url, id);
      } catch {
      }
    }
  }

  async function handleEdit(commentId, body) {
    try {
      await updateComment(url, id, commentId, { body: body });
      await loadComments(url, id);
    } catch {
    }
  }

  async function handleDelete(commentId) {
    try {
      await deleteComment(url, id, commentId);
      await loadComments(url, id);
    } catch {
    }
  }

  return (
    <div className="grid w-full gap-2">
      <div className="flex gap-2">
        <Button size="sm" variant="ghost" onClick={handleShow}>
          Show comments
        </Button>
      </div>

      <form onSubmit={handleSubmit(handleAdd)} className="flex gap-2">
        <Input placeholder="New comment" {...register("body")} />
        <Button size="sm" variant="ghost" type="submit">
          Add comment
        </Button>
      </form>

      {openId === id &&
        comments
          .filter((e) => !e.deleted_at)
          .map((e) => (
            <div key={e.id} className="flex gap-2">
              <Input defaultValue={e.body} onBlur={(event) => handleEdit(e.id, event.target.value)} />
              <Button size="sm" variant="destructive" onClick={() => handleDelete(e.id)}>
                Delete
              </Button>
            </div>
          ))}
    </div>
  );
}

export default CommentList;
