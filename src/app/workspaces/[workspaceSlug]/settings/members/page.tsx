import { Suspense } from "react";
import Auth from "@/features/auth/components/auth";
import MemberList from "@/features/workspaces/components/member-list";

export default function MembersPage() {
  return (
    <main className="mx-auto grid w-full max-w-3xl gap-6 p-6">
      <Auth />

      <div className="grid gap-1 border-b pb-4">
        <h1 className="text-2xl font-semibold">Members</h1>
        <p className="text-sm text-muted-foreground">Invite people and manage your team.</p>
      </div>

      <Suspense>
        <MemberList />
      </Suspense>
    </main>
  );
}
