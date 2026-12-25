"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProjects } from "@/features/projects/actions";

function ProjectList() {
  const { workspaceSlug } = useParams();
  const [projects, setProjects] = useState([{ id: "", name: "" }]);

  async function loadProjects() {
    try {
      setProjects(await getProjects(String(workspaceSlug)));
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
