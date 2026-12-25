import { Suspense, type ReactNode } from "react";
import Sidebar, { TopBar } from "@/components/sidebar";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <Suspense>
        <TopBar />
      </Suspense>

      <div className="flex flex-1 flex-col md:flex-row">
        <Suspense>
          <Sidebar />
        </Suspense>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
