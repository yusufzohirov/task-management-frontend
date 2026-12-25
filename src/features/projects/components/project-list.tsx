"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { create } from "zustand";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProjects } from "@/features/projects/actions";

// склад: проекты видны и на странице, и в меню слева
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
      alert("Could not load projects");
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
            <Link key={e.id} href={`/workspaces/${workspaceSlug}/projects/${e.id}/issues`}>
              <Card size="sm" className="hover:bg-muted">
                <CardContent className="font-medium break-words">{e.name}</CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default ProjectList;
