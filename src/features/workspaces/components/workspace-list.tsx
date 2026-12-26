"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getWorkspaces } from "@/features/workspaces/actions";

function WorkspaceList() {
  const [workspaces, setWorkspaces] = useState([{ id: "", name: "", slug: "" }]);

  async function loadWorkspaces() {
    try {
      setWorkspaces(await getWorkspaces());
    } catch {
    }
  }

  return (
    <div className="grid gap-3">
      <Button variant="outline" onClick={loadWorkspaces} className="w-fit">
        Show workspaces
      </Button>

      <div className="grid gap-3 sm:grid-cols-2">
        {workspaces.map((item) => {
          if (!item.id) {
            return null;
          }

          return (
            <Link key={item.id} href={`/workspaces/${item.slug}/projects`}>
              <Card size="sm" className="hover:bg-muted">
                <CardContent className="font-medium break-words">{item.name}</CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default WorkspaceList;
