"use client";

import { useParams } from "next/navigation";
import { create } from "zustand";
import { createRelation, deleteRelation, getRelations } from "@/features/issues/actions";
import { useIssueStore } from "@/features/issues/store";

const useRelationStore = create(() => ({
  openId: "",
  links: [{ id: "", related_issue: { title: "" } }],
}));

function IssueRelations({ id }) {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const issues = useIssueStore((store) => store.issues);
  const openId = useRelationStore((store) => store.openId);
  const links = useRelationStore((store) => store.links);

  async function handleShow() {
    try {
      useRelationStore.setState({ openId: id, links: await getRelations(url, id) });
    } catch {
    }
  }

  async function handleAdd(otherId) {
    try {
      await createRelation(url, id, { related_issue_id: otherId, relation_type: "relates_to" });
      await handleShow();
    } catch {
    }
  }

  async function handleDelete(linkId) {
    try {
      await deleteRelation(url, id, linkId);
      await handleShow();
    } catch {
    }
  }

  if (openId !== id) {
    return (
      <button type="button" className="w-full text-left text-sm" onClick={handleShow}>
        Show relations
      </button>
    );
  }

  return (
    <div className="flex w-full flex-col gap-2 text-sm">
      {links.map((e) => (
        <button key={e.id} type="button" className="text-left" onClick={() => handleDelete(e.id)}>
          {e.related_issue.title} ×
        </button>
      ))}

      <select
        aria-label="Related issue"
        value=""
        onChange={(event) => handleAdd(event.target.value)}
        className="h-7 rounded-md border bg-card px-2"
      >
        <option value="">+ Related issue</option>
        {issues.map((e) => (
          <option key={e.id} value={e.id}>
            {e.title}
          </option>
        ))}
      </select>
    </div>
  );
}

export default IssueRelations;
