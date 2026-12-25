"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { BriefcaseIcon, SquarePenIcon, UserIcon } from "lucide-react";
import LogoutButton from "@/features/auth/components/logout-button";
import { useProjectStore } from "@/features/projects/components/project-list";

// верхняя панель: workspace слева, профиль и выход справа
export function TopBar() {
  const { workspaceSlug } = useParams();

  return (
    <header className="flex items-center justify-between gap-2 border-b bg-card px-3 py-2">
      <Link href="/workspaces" className="flex min-w-0 items-center gap-2 font-semibold">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground uppercase">
          {String(workspaceSlug).slice(0, 1)}
        </span>
        <span className="truncate">{workspaceSlug}</span>
      </Link>

      <div className="flex items-center gap-2">
        <Link href="/profile" aria-label="Profile" className="rounded-full bg-muted p-2">
          <UserIcon className="size-4" />
        </Link>
        <LogoutButton />
      </div>
    </header>
  );
}

// меню слева
function Sidebar() {
  const { workspaceSlug } = useParams();
  const slug = useProjectStore((store) => store.slug);
  const projects = useProjectStore((store) => store.projects);
  const link = "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted";

  return (
    <aside className="flex flex-col gap-1 border-b bg-card p-3 md:w-60 md:shrink-0 md:border-r md:border-b-0">
      <Link href={`/workspaces/${workspaceSlug}/projects`} className={link + " border"}>
        <SquarePenIcon className="size-4" />
        New work item
      </Link>

      <p className="px-2 pt-3 text-xs font-medium text-muted-foreground">Workspace</p>
      <Link href={`/workspaces/${workspaceSlug}/projects`} className={link}>
        <BriefcaseIcon className="size-4" />
        Projects
      </Link>

      {slug === workspaceSlug &&
        projects.map((e) => {
          if (!e.id) return null;

          return (
            <Link
              key={e.id}
              href={`/workspaces/${workspaceSlug}/projects/${e.id}/issues`}
              className={link + " pl-8 text-muted-foreground"}
            >
              <span className="truncate">{e.name}</span>
            </Link>
          );
        })}
    </aside>
  );
}

export default Sidebar;
