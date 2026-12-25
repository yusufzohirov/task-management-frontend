"use client";

import { Button } from "@/components/ui/button";

export default function Error({ retry }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">Try again or reload the page</p>
      <Button onClick={() => retry()}>Try again</Button>
    </main>
  );
}

