"use client";

import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  addModuleIssue,
  createModule,
  deleteModule,
  getModuleIssues,
  getModules,
  removeModuleIssue,
} from "@/features/modules/actions";
import { useIssueStore } from "@/features/issues/store";

const useModuleStore = create(() => ({
  modules: [{ id: "", name: "", issues: [{ id: "", title: "" }] }],
}));

function ModuleList() {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const modules = useModuleStore((store) => store.modules);
  const issues = useIssueStore((store) => store.issues);

  async function loadModules() {
    try {
      const data = await getModules(url);

      for (const item of data) {
        item.issues = await getModuleIssues(url, item.id);
      }

      useModuleStore.setState({ modules: data });
    } catch {
    }
  }

  async function handleCreate(name) {
    if (name) {
      try {
        await createModule(url, { name: name });
        await loadModules();
      } catch {
      }
    }
  }

  async function handleDelete(id) {
    try {
      await deleteModule(url, id);
      await loadModules();
    } catch {
    }
  }

  async function handleAdd(id, issueId) {
    try {
      await addModuleIssue(url, id, { issue_ids: [issueId] });
      await loadModules();
    } catch {
    }
  }

  async function handleRemove(id, issueId) {
    try {
      await removeModuleIssue(url, id, issueId);
      await loadModules();
    } catch {
    }
  }

  return (
    <div className="grid gap-2">
      <div className="flex gap-2">
        <Button variant="outline" onClick={loadModules}>
          Show modules
        </Button>
        <Input placeholder="New module" onBlur={(event) => handleCreate(event.target.value)} />
      </div>

      {modules.map((e) => {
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
              aria-label="Add issue to module"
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

export default ModuleList;
