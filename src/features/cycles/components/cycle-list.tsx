"use client";

import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  addCycleIssue,
  createCycle,
  deleteCycle,
  getCycleIssues,
  getCycles,
  removeCycleIssue,
} from "@/features/cycles/actions";
import { useIssueStore } from "@/features/issues/store";

const useCycleStore = create(() => ({
  cycles: [{ id: "", name: "", issues: [{ id: "", title: "" }] }],
}));

function CycleList() {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const cycles = useCycleStore((store) => store.cycles);
  const issues = useIssueStore((store) => store.issues);

  async function loadCycles() {
    try {
      const cycles = await getCycles(url);

      for (const cycle of cycles) {
        cycle.issues = await getCycleIssues(url, cycle.id);
      }

      useCycleStore.setState({ cycles: cycles });
    } catch {
    }
  }

  async function handleCreate(name) {
    if (name) {
      try {
        await createCycle(url, { name: name });
        await loadCycles();
      } catch {
      }
    }
  }

  async function handleDelete(id) {
    try {
      await deleteCycle(url, id);
      await loadCycles();
    } catch {
    }
  }

  async function handleAdd(id, issueId) {
    try {
      await addCycleIssue(url, id, { issue_ids: [issueId] });
      await loadCycles();
    } catch {
    }
  }

  async function handleRemove(id, issueId) {
    try {
      await removeCycleIssue(url, id, issueId);
      await loadCycles();
    } catch {
    }
  }

  return (
    <div className="grid gap-2">
      <div className="flex gap-2">
        <Button variant="outline" onClick={loadCycles}>
          Show cycles
        </Button>
        <Input placeholder="New cycle" onBlur={(event) => handleCreate(event.target.value)} />
      </div>

      {cycles.map((e) => {
        if (!e.id) {
          return null;
        }

        return (
          <div key={e.id} className="flex flex-wrap items-center gap-2">
            <p>{e.name}</p>
            <Button size="sm" variant="destructive" onClick={() => handleDelete(e.id)}>
              Delete
            </Button>

            {e.issues.map((issue) => (
              <Button key={issue.id} size="sm" variant="secondary" onClick={() => handleRemove(e.id, issue.id)}>
                {issue.title} ×
              </Button>
            ))}

            <select
              aria-label="Add issue to cycle"
              value=""
              onChange={(event) => handleAdd(e.id, event.target.value)}
              className="h-7 rounded-md border bg-card px-2 text-sm"
            >
              <option value="">+ Issue</option>
              {issues.map((issue) => (
                <option key={issue.id} value={issue.id}>
                  {issue.title}
                </option>
              ))}
            </select>
          </div>
        );
      })}
    </div>
  );
}

export default CycleList;
