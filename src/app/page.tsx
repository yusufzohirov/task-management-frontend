import Link from "next/link";
import { Button } from "@/components/ui/button";

// TODO(логика): по ТЗ главная — редирект: есть сессия → /workspaces, нет → /login.

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">Task Management</h1>
      <div className="flex gap-2">
        <Button nativeButton={false} render={<Link href="/login" />}>
          Sign in
        </Button>
        <Button variant="outline" nativeButton={false} render={<Link href="/workspaces" />}>
          Workspaces
        </Button>
      </div>
    </main>
  );
}
