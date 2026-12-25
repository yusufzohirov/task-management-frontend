import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Auth from "@/features/auth/components/auth";
import CreateWorkspaceForm from "@/features/workspaces/components/create-workspace-form";
import WorkspaceList from "@/features/workspaces/components/workspace-list";

export default function WorkspacesPage() {
  return (
    <main className="mx-auto grid w-full max-w-3xl gap-6 p-6">
      <Auth />
      <h1 className="text-2xl font-semibold">Workspaces</h1>

      <Card>
        <CardHeader>
          <CardTitle>New workspace</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateWorkspaceForm />
        </CardContent>
      </Card>

      <WorkspaceList />
    </main>
  );
}
