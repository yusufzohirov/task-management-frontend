"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import LogoutButton from "@/features/auth/components/logout-button";
import { useProjectStore } from "@/features/projects/components/project-list";

function Sidebar() {
  const { workspaceSlug } = useParams();
  const slug = useProjectStore((store) => store.slug);
  const projects = useProjectStore((store) => store.projects);

  return (
    <aside className="flex flex-wrap items-center gap-1 border-b bg-card p-3 md:w-60 md:shrink-0 md:flex-col md:flex-nowrap md:items-stretch md:border-r md:border-b-0">
      <Link href="/workspaces" className="rounded-md p-2 font-semibold break-words hover:bg-muted">
        {workspaceSlug}
      </Link>

      <Link href={`/workspaces/${workspaceSlug}/projects`} className="rounded-md p-2 hover:bg-muted">
        Projects
      </Link>

      {slug === workspaceSlug &&
        projects.map((e) => {
          if (!e.id) return null;

          return (
            <Link
              key={e.id}
              href={`/workspaces/${workspaceSlug}/projects/${e.id}/issues`}
              className="rounded-md p-2 text-sm break-words text-muted-foreground hover:bg-muted md:pl-5"
            >
              {e.name}
            </Link>
          );
        })}

      <Link href="/profile" className="rounded-md p-2 hover:bg-muted">
        Profile
      </Link>
      <LogoutButton />
    </aside>
  );
}

export default Sidebar;
