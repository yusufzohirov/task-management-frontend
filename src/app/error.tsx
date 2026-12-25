"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

type Props = {
  error: unknown;
  retry: () => void;
};

export default function Error({ error, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">Try again or reload the page</p>
      <Button onClick={() => retry()}>Try again</Button>
    </main>
  );
}

