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
    <main className="mx-auto grid w-full max-w-6xl justify-items-start gap-4 p-6">
      <h2 className="text-xl font-semibold">Couldn’t load projects</h2>
      <Button variant="outline" onClick={() => retry()}>
        Try again
      </Button>
    </main>
  );
}
