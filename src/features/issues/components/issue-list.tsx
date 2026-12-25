"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import CommentList from "@/features/comments/components/comment-list";
import { deleteIssue, updateIssue } from "@/features/issues/actions";
import { loadIssues, useIssueStore } from "@/features/issues/store";

function IssueList() {
  const { workspaceSlug, projectId } = useParams();
  const url = `/workspaces/${workspaceSlug}/projects/${projectId}`;
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const issues = useIssueStore((store) => store.issues);
  const states = useIssueStore((store) => store.states);

  async function handleShow() {
    try {
      await loadIssues(url, search);
    } catch {
      alert("Could not load issues");
    }
  }

  async function handleSearch(text = "") {
    router.replace("?search=" + encodeURIComponent(text));

    try {
      await loadIssues(url, text);
    } catch {
      alert("Could not search issues");
    }
  }

  async function handleEdit(id = "") {
    const title = prompt("New title");

    if (title) {
      try {
        await updateIssue(url, id, { title: title });
        await loadIssues(url, search);
      } catch {
        alert("Could not update issue");
      }
    }
  }

  async function handleStatus(id = "", stateId = "") {
    try {
      await updateIssue(url, id, { state_id: stateId });
      await loadIssues(url, search);
    } catch {
      alert("Could not change status");
    }
  }

  async function handlePriority(id = "", priority = "") {
    try {
      await updateIssue(url, id, { priority: priority });
      await loadIssues(url, search);
    } catch {
      alert("Could not change priority");
    }
  }

  async function handleDelete(id = "") {
    try {
      await deleteIssue(url, id);
      await loadIssues(url, search);
    } catch {
      alert("Could not delete issue");
    }
  }

  return (
    <div className="grid gap-3">
      <div className="flex gap-2">
        <Input
          placeholder="Search issues"
          defaultValue={search}
          onChange={(event) => handleSearch(event.target.value)}
        />
        <Button variant="outline" onClick={handleShow}>
          Show issues
        </Button>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-start md:overflow-x-auto md:pb-2">
        {states.map((s) => {
          if (!s.id) return null;

          return (
            <section key={s.id} className="grid content-start gap-2 md:w-72 md:shrink-0">
              <h2 className="text-sm font-medium text-muted-foreground">{s.name}</h2>

              {issues
                .filter((e) => e.state_id === s.id)
                .map((e) => (
                  <Card key={e.id} size="sm">
                    <CardContent className="flex flex-wrap items-center gap-2">
                      <h3 className="w-full font-medium break-words">{e.title}</h3>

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
                      <Button size="sm" variant="outline" onClick={() => handleEdit(e.id)}>
                        Edit
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(e.id)}>
                        Delete
                      </Button>
                      <CommentList id={e.id} />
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
