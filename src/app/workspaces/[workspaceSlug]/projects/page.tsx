import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Auth from "@/features/auth/components/auth";
import NotificationList from "@/features/notifications/components/notification-list";
import CreateProjectForm from "@/features/projects/components/create-project-form";
import ProjectList from "@/features/projects/components/project-list";

export default function ProjectsPage() {
  return (
    <main className="mx-auto grid w-full max-w-3xl gap-6 p-6">
      <Auth />
      <h1 className="text-2xl font-semibold">Projects</h1>

      <Card>
        <CardHeader>
          <CardTitle>New project</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateProjectForm />
        </CardContent>
      </Card>

      <ProjectList />

      <NotificationList />
    </main>
  );
}
