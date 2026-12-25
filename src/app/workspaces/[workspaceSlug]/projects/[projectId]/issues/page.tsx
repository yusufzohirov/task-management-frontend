import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Auth from "@/features/auth/components/auth";
import CreateIssueForm from "@/features/issues/components/create-issue-form";
import IssueList from "@/features/issues/components/issue-list";

export default function IssuesPage() {
  return (
    <main className="mx-auto grid w-full max-w-3xl gap-6 p-6">
      <Auth />
      <h1 className="text-2xl font-semibold">Issues</h1>

      <Card>
        <CardHeader>
          <CardTitle>New issue</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateIssueForm />
        </CardContent>
      </Card>

      <IssueList />
    </main>
  );
}
