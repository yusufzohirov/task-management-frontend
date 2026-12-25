import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-6xl font-semibold">404</p>
      <h1 className="text-xl font-semibold">Page not found</h1>
      <Button nativeButton={false} render={<Link href="/workspaces" />}>
        Go home
      </Button>
    </main>
  );
}
