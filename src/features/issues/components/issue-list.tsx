"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import CycleList from "@/features/cycles/components/cycle-list";
import ModuleList from "@/features/modules/components/module-list";
import ActivityList from "@/features/activity/components/activity-list";
import AttachmentList from "@/features/attachments/components/attachment-list";
import CommentList from "@/features/comments/components/comment-list";
import { createIssue, deleteIssue, updateIssue } from "@/features/issues/actions";
import IssueAssignees, { loadAssignees } from "@/features/issues/components/issue-assignees";
import IssueRelations from "@/features/issues/components/issue-relations";
import { loadIssues, useIssueStore } from "@/features/issues/store";
import IssueLabels from "@/features/labels/components/issue-labels";
import LabelList from "@/features/labels/components/label-list";
import StateForm from "@/features/states/components/state-form";
import StateHeader from "@/features/states/components/state-header";

const useErrorStore = create(() => ({ error: "" }));

function IssueList() {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const issues = useIssueStore((store) => store.issues);
  const states = useIssueStore((store) => store.states);
  const error = useErrorStore((store) => store.error);

  async function handleShow() {
    try {
      useErrorStore.setState({ error: "" });
      await loadIssues(url, search);
      await loadAssignees(workspaceSlug, url);
    } catch {
      useErrorStore.setState({ error: "No access" });
    }
  }

  async function handleSearch(text) {
    router.replace("?search=" + encodeURIComponent(text));

    try {
      await loadIssues(url, text);
    } catch {
    }
  }

  async function handleEdit(id, title) {
    if (title) {
      try {
        await updateIssue(url, id, { title: title });
        await loadIssues(url, search);
      } catch {
      }
    }
  }

  async function handleDescription(id, text) {
    try {
      await updateIssue(url, id, { description: text });
      await loadIssues(url, search);
    } catch {
    }
  }

  async function handleStartDate(id, date) {
    try {
      await updateIssue(url, id, { start_date: date ? date + "T00:00:00.000Z" : null });
      await loadIssues(url, search);
    } catch {
    }
  }

  async function handleDueDate(id, date) {
    try {
      await updateIssue(url, id, { due_date: date ? date + "T00:00:00.000Z" : null });
      await loadIssues(url, search);
    } catch {
    }
  }

  async function handleSubIssue(id, title) {
    if (title) {
      try {
        await createIssue(url, { title: title, parent_id: id, state_id: states[0].id });
        await loadIssues(url, search);
      } catch {
      }
    }
  }

  async function handleStatus(id, stateId) {
    try {
      await updateIssue(url, id, { state_id: stateId });
      await loadIssues(url, search);
    } catch {
    }
  }

  async function handlePriority(id, priority) {
    try {
      await updateIssue(url, id, { priority: priority });
      await loadIssues(url, search);
    } catch {
    }
  }

  async function handleDelete(id) {
    try {
      await deleteIssue(url, id);
      await loadIssues(url, search);
    } catch {
    }
  }

  return (
    <div className="grid gap-4">
      <div className="flex max-w-xl gap-2">
        <Input
          placeholder="Search issues"
          defaultValue={search}
          onChange={(event) => handleSearch(event.target.value)}
        />
        <Button variant="outline" onClick={handleShow}>
          Show issues
        </Button>
      </div>

      <p className="text-destructive">{error}</p>

      <div className="grid items-start gap-2 md:grid-cols-2 xl:grid-cols-4">
        <details className="rounded-lg border bg-card p-3">
          <summary className="cursor-pointer text-sm font-medium">Statuses</summary>
          <div className="mt-3">
            <StateForm />
          </div>
        </details>
        <details className="rounded-lg border bg-card p-3">
          <summary className="cursor-pointer text-sm font-medium">Labels</summary>
          <div className="mt-3">
            <LabelList />
          </div>
        </details>
        <details className="rounded-lg border bg-card p-3">
          <summary className="cursor-pointer text-sm font-medium">Cycles</summary>
          <div className="mt-3">
            <CycleList />
          </div>
        </details>
        <details className="rounded-lg border bg-card p-3">
          <summary className="cursor-pointer text-sm font-medium">Modules</summary>
          <div className="mt-3">
            <ModuleList />
          </div>
        </details>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-start md:overflow-x-auto md:pb-2">
        {states.map((s) => {
          if (!s.id) return null;

          return (
            <section key={s.id} className="grid content-start gap-2 rounded-lg bg-muted/40 p-2 md:w-80 md:shrink-0">
              <StateHeader id={s.id} name={s.name} />

              {issues
                .filter((e) => e.state_id === s.id)
                .map((e) => (
                  <Card key={e.id} size="sm">
                    <CardContent className="flex flex-wrap items-center gap-2">
                      <Input
                        key={e.title}
                        aria-label="Title"
                        defaultValue={e.title}
                        onBlur={(event) => {
                          if (event.target.value !== e.title) handleEdit(e.id, event.target.value);
                        }}
                      />

                      <select
                        aria-label="Status"
                        value={e.state_id}
                        onChange={(event) => handleStatus(e.id, event.target.value)}
                        className="h-7 rounded-md border bg-card px-2 text-sm"
                      >
                        {states.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Priority"
                        value={e.priority}
                        onChange={(event) => handlePriority(e.id, event.target.value)}
                        className="h-7 rounded-md border bg-card px-2 text-sm"
                      >
                        <option value="none">No priority</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(e.id)}>
                        Delete
                      </Button>
                      <details className="w-full">
                        <summary className="cursor-pointer text-sm text-muted-foreground">Details</summary>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <label className="flex w-full justify-between text-sm">
                            Start date
                            <input
                              type="date"
                              defaultValue={(e.start_date || "").slice(0, 10)}
                              onChange={(event) => handleStartDate(e.id, event.target.value)}
                            />
                          </label>
                          <label className="flex w-full justify-between text-sm">
                            Due date
                            <input
                              type="date"
                              defaultValue={(e.due_date || "").slice(0, 10)}
                              onChange={(event) => handleDueDate(e.id, event.target.value)}
                            />
                          </label>
                          <details className="w-full">
                            <summary className="cursor-pointer text-sm">Description</summary>
                            <textarea
                              aria-label="Description"
                              defaultValue={e.description || ""}
                              onBlur={(event) => handleDescription(e.id, event.target.value)}
                              className="mt-2 w-full rounded-md border bg-background p-2 text-sm"
                            />
                          </details>
                          {issues
                            .filter((sub) => sub.parent_id === e.id)
                            .map((sub) => (
                              <p key={sub.id} className="w-full text-sm">
                                — {sub.title}
                              </p>
                            ))}
                          {!e.parent_id && (
                            <Input
                              aria-label="New sub-issue"
                              placeholder="New sub-issue"
                              onBlur={(event) => {
                                handleSubIssue(e.id, event.target.value);
                                event.target.value = "";
                              }}
                            />
                          )}
                          <IssueRelations id={e.id} />
                          <IssueAssignees id={e.id} />
                          <IssueLabels id={e.id} />
                          <AttachmentList id={e.id} />
                          <CommentList id={e.id} />
                          <ActivityList id={e.id} />
                        </div>
                      </details>
                    </CardContent>
                  </Card>
                ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default IssueList;
