"use client";

import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createComment } from "@/features/comments/actions";
import { loadComments, useCommentStore } from "@/features/comments/store";

function CommentList({ id = "" }) {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const openId = useCommentStore((store) => store.openId);
  const comments = useCommentStore((store) => store.comments);

  async function handleShow() {
    try {
      await loadComments(url, id);
    } catch {
      alert("Could not load comments");
    }
  }

  async function handleAdd() {
    const body = prompt("New comment");

    if (body) {
      try {
        await createComment(url, id, { body: body });
        await loadComments(url, id);
      } catch {
        alert("Could not add comment");
      }
    }
  }

  return (
    <div className="grid w-full gap-2">
      <div className="flex gap-2">
        <Button size="sm" variant="ghost" onClick={handleShow}>
          Show comments
        </Button>
        <Button size="sm" variant="ghost" onClick={handleAdd}>
          Add comment
        </Button>
      </div>

      {openId === id &&
        comments.map((e) => (
          <p key={e.id} className="rounded-md bg-muted p-2 text-sm break-words">
            {e.body}
          </p>
        ))}
    </div>
  );
}

export default CommentList;
