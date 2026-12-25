import { Suspense } from "react";
import Auth from "@/features/auth/components/auth";
import GeneralForm from "@/features/workspaces/components/general-form";

export default function SettingsPage() {
  return (
    <main className="mx-auto grid w-full max-w-3xl gap-6 p-6">
      <Auth />

      <div className="grid gap-1 border-b pb-4">
        <h1 className="text-2xl font-semibold">General</h1>
        <p className="text-sm text-muted-foreground">Change the name of your workspace.</p>
      </div>

      <Suspense>
        <GeneralForm />
      </Suspense>
    </main>
  );
}
