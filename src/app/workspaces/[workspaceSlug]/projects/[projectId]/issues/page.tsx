import Auth from "@/features/auth/components/auth";
import CreateIssueForm from "@/features/issues/components/create-issue-form";
import IssueList from "@/features/issues/components/issue-list";

export default function IssuesPage() {
  return (
    <main className="grid w-full grid-cols-1 content-start gap-4 p-6">
      <Auth />
      <h1 className="text-2xl font-semibold">Issues</h1>

      <CreateIssueForm />

      <IssueList />
    </main>
  );
}
