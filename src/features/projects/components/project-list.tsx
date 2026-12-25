"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { deleteProject, getProjects, updateProject } from "@/features/projects/actions";
import ProjectMembers from "@/features/projects/components/project-members";

export const useProjectStore = create(() => ({
  slug: "",
  projects: [{ id: "", name: "" }],
}));

function ProjectList() {
  const { workspaceSlug } = useParams();
  const projects = useProjectStore((store) => store.projects);

  async function loadProjects() {
    try {
      const data = await getProjects(String(workspaceSlug));
      useProjectStore.setState({ slug: String(workspaceSlug), projects: data });
    } catch {
    }
  }

  async function handleRename(id, name) {
    if (name) {
      try {
        await updateProject(workspaceSlug, id, { name: name });
        await loadProjects();
      } catch {
      }
    }
  }

  async function handleDelete(id) {
    try {
      await deleteProject(workspaceSlug, id);
      await loadProjects();
    } catch {
    }
  }

  return (
    <div className="grid gap-3">
      <Button variant="outline" onClick={loadProjects} className="w-fit">
        Show projects
      </Button>

      <div className="grid gap-3 sm:grid-cols-2">
        {projects.map((e) => {
          if (!e.id) return null;

          return (
            <Card key={e.id} size="sm">
              <CardContent className="flex flex-wrap gap-2">
                <Input
                  aria-label="Project name"
                  defaultValue={e.name}
                  onBlur={(event) => handleRename(e.id, event.target.value)}
                />
                <Button
                  nativeButton={false}
                  render={<Link href={`/workspaces/${workspaceSlug}/projects/${e.id}/issues`} />}
                >
                  Open
                </Button>
                <Button variant="destructive" onClick={() => handleDelete(e.id)}>
                  Delete
                </Button>
                <ProjectMembers id={e.id} />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default ProjectList;
