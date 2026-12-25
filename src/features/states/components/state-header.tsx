"use client";

import { useParams, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loadIssues } from "@/features/issues/store";
import { deleteState, updateState } from "@/features/states/actions";

function StateHeader({ id, name }) {
  const { workspaceSlug, projectId } = useParams();
  const search = useSearchParams().get("search") || "";
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;

  async function handleRename(text) {
    try {
      await updateState(url, id, { name: text });
      await loadIssues(url, search);
    } catch {
    }
  }

  async function handleDelete() {
    try {
      await deleteState(url, id);
      await loadIssues(url, search);
    } catch {
    }
  }

  return (
    <div className="flex gap-2">
      <Input
        aria-label="Status name"
        defaultValue={name}
        onBlur={(event) => handleRename(event.target.value)}
      />
      <Button size="sm" variant="ghost" onClick={handleDelete}>
        Delete
      </Button>
    </div>
  );
}

export default StateHeader;
