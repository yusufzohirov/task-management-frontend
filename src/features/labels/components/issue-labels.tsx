"use client";

import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { addLabel, removeLabel } from "@/features/labels/actions";
import { loadLabels, useLabelStore } from "@/features/labels/store";

function IssueLabels({ id }) {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const labels = useLabelStore((store) => store.labels);

  async function handleAdd(labelId) {
    try {
      await addLabel(url, id, { label_id: labelId });
      await loadLabels(url);
    } catch {
    }
  }

  async function handleRemove(labelId) {
    try {
      await removeLabel(url, id, labelId);
      await loadLabels(url);
    } catch {
    }
  }

  return (
    <div className="flex w-full flex-wrap gap-2">
      {labels
        .filter((e) => e.issues.includes(id))
        .map((e) => (
          <Button key={e.id} size="sm" variant="secondary" onClick={() => handleRemove(e.id)}>
            {e.name} ×
          </Button>
        ))}

      <select
        aria-label="Add label"
        value=""
        onChange={(event) => handleAdd(event.target.value)}
        className="h-7 rounded-md border bg-card px-2 text-sm"
      >
        <option value="">+ Label</option>
        {labels.map((e) => {
          if (!e.id) return null;

          return (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          );
        })}
      </select>
    </div>
  );
}

export default IssueLabels;
